import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

// Pre-allocated scratch helpers (zero GC inside animation loop)
const _v1 = new THREE.Vector3();
const _quat = new THREE.Quaternion();
const _scale = new THREE.Vector3(1, 1, 1);
const _mat4 = new THREE.Matrix4();
const _color = new THREE.Color();
const _targetSky = new THREE.Color();
const _targetBeacon = new THREE.Color();
const _targetGroundTop = new THREE.Color();
const _targetWater = new THREE.Color();
const _lookTarget = new THREE.Vector3();

function detectSoftwareGl() {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return false;
  }
}

function hash2D(x, z, seed = 17) {
  const n = Math.sin(x * 127.1 + z * 311.7 + seed * 74.7) * 43758.5453123;
  return n - Math.floor(n);
}

function createVoxelTileTexture(baseHex, accentHex, pattern = 'noise', maxAniso = 4) {
  const canvas = document.createElement('canvas');
  canvas.width = 16;
  canvas.height = 16;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 16, 16);

  const cBase = new THREE.Color(baseHex);
  const cAcc = new THREE.Color(accentHex);

  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      const r = hash2D(x * 3, y * 5, 29);
      if (pattern === 'stone' && (y % 4 === 0 || (x + (y >> 2) * 4) % 8 === 0)) {
        ctx.fillStyle = cAcc.clone().multiplyScalar(0.84).getStyle();
        ctx.fillRect(x, y, 1, 1);
      } else if (pattern === 'wood' && x % 3 === 0) {
        ctx.fillStyle = cAcc.getStyle();
        ctx.fillRect(x, y, 1, 1);
      } else if (r > 0.6) {
        ctx.fillStyle = cAcc.clone().lerp(cBase, 0.52).getStyle();
        ctx.fillRect(x, y, 1, 1);
      } else if (r < 0.2) {
        ctx.fillStyle = cBase.clone().multiplyScalar(0.87).getStyle();
        ctx.fillRect(x, y, 1, 1);
      }
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.anisotropy = maxAniso;
  tex.needsUpdate = true;
  return tex;
}

function createSoftShadowTexture() {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(size / 2, size / 2, 6, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(15, 23, 42, 0.48)');
  grad.addColorStop(0.55, 'rgba(15, 23, 42, 0.2)');
  grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export class MenuScene3D {
  constructor(mountEl, { onContextLost } = {}) {
    this.mountEl = mountEl;
    this.onContextLost = onContextLost;
    this.isSoftwareGl = detectSoftwareGl();
    this.reducedMotion = Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.clock = new THREE.Clock();
    this.frameId = 0;
    this.disposed = false;
    this.running = false;

    this.pointerTarget = { x: 0, y: 0 };
    this.pointerSmooth = { x: 0, y: 0 };

    this.islandGroup = new THREE.Group();
    this.clouds = [];
    this.motes = [];
    this.waterTiles = [];
    this.hero = { group: null, parts: {} };
    this.beaconParts = {};
    this.workbenchGem = null;
    this.chestOrb = null;

    this.themeMatRefs = {
      grassMat: null,
      waterMat: null,
      beaconMat: null,
      beamMat: null,
      accentFlagMat: null
    };

    this.textures = [];
    this.materials = [];
    this.geometries = [];
    this.elapsed = 0;

    this._onResize = () => this.handleResize();
    this._onPointerMove = (e) => {
      const w = Math.max(1, window.innerWidth);
      const h = Math.max(1, window.innerHeight);
      this.pointerTarget.x = (e.clientX / w) * 2 - 1;
      this.pointerTarget.y = (e.clientY / h) * 2 - 1;
    };

    this.init();
  }

  init() {
    if (!this.mountEl) return;
    const width = this.mountEl.clientWidth || window.innerWidth;
    const height = this.mountEl.clientHeight || window.innerHeight;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x5fa8d3);
    this.scene.fog = new THREE.FogExp2(0x5fa8d3, 0.022);

    this.camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 140);
    this.camera.position.set(1.2, 5.1, 13.8);

    try {
      this.renderer = new THREE.WebGLRenderer({
        antialias: !this.isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: false
      });
    } catch {
      this.onContextLost?.();
      return;
    }

    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(this.isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.shadowMap.enabled = !this.isSoftwareGl;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const canvas = this.renderer.domElement;
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      this.stop();
      this.onContextLost?.();
    });
    canvas.addEventListener('webglcontextrestored', () => {
      if (!this.disposed) this.start();
    });

    this.mountEl.innerHTML = '';
    this.mountEl.appendChild(canvas);

    // Studio environment reflection for metallic/crystal accents
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();

    // Warm sunlight + cool sky/ground fill + crisp rim light
    const hemi = new THREE.HemisphereLight(0xd9f2ff, 0x5c4738, 0.85);
    this.scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xfff1cc, 1.55);
    sun.position.set(14, 22, 12);
    sun.castShadow = !this.isSoftwareGl;
    sun.shadow.mapSize.width = 1024;
    sun.shadow.mapSize.height = 1024;
    sun.shadow.camera.near = 2;
    sun.shadow.camera.far = 60;
    const d = 14;
    sun.shadow.camera.left = -d;
    sun.shadow.camera.right = d;
    sun.shadow.camera.top = d;
    sun.shadow.camera.bottom = -d;
    sun.shadow.bias = -0.0005;
    sun.shadow.normalBias = 0.02;
    this.scene.add(sun);

    const rim = new THREE.DirectionalLight(0x7dd3fc, 0.45);
    rim.position.set(-14, 9, -12);
    this.scene.add(rim);

    // Shift island slightly to the right so the left menu copy breathes effortlessly
    this.islandGroup.position.set(2.3, -0.35, 0);
    this.scene.add(this.islandGroup);

    this.buildIsland();
    this.buildHeroExplorer();
    this.buildBeaconMonument();
    this.buildWorkbenchProp();
    this.buildChestProp();
    this.buildClouds();
    this.buildFloatingMotes();

    _targetSky.setHex(0x6db4d8);
    _targetBeacon.setHex(0xf59e0b);
    _targetGroundTop.setHex(0x52a354);
    _targetWater.setHex(0x219ebc);

    window.addEventListener('resize', this._onResize);
    window.addEventListener('pointermove', this._onPointerMove, { passive: true });
  }

  setBiomePalette({ skyColor = 0x6db4d8, groundTop = '#52a354', water = '#219ebc', accent = '#f59e0b' } = {}) {
    _targetSky.set(skyColor);
    _targetGroundTop.set(groundTop);
    _targetWater.set(water);
    _targetBeacon.set(accent);
    if (this.reducedMotion && !this.disposed) {
      this.applyPaletteImmediate();
      this.renderer?.render(this.scene, this.camera);
    }
  }

  applyPaletteImmediate() {
    if (this.scene?.background) this.scene.background.copy(_targetSky);
    if (this.scene?.fog) this.scene.fog.color.copy(_targetSky);
    if (this.themeMatRefs.grassMat) this.themeMatRefs.grassMat.color.copy(_targetGroundTop);
    if (this.themeMatRefs.waterMat) this.themeMatRefs.waterMat.color.copy(_targetWater);
    if (this.themeMatRefs.beaconMat) {
      this.themeMatRefs.beaconMat.color.copy(_targetBeacon);
      this.themeMatRefs.beaconMat.emissive.copy(_targetBeacon);
    }
    if (this.themeMatRefs.beamMat) this.themeMatRefs.beamMat.color.copy(_targetBeacon);
    if (this.themeMatRefs.accentFlagMat) this.themeMatRefs.accentFlagMat.color.copy(_targetBeacon);
  }

  track(resource) {
    if (resource?.isTexture) this.textures.push(resource);
    else if (resource?.isMaterial) this.materials.push(resource);
    else if (resource?.isBufferGeometry) this.geometries.push(resource);
    return resource;
  }

  buildIsland() {
    const maxAniso = this.renderer?.capabilities?.getMaxAnisotropy?.() || 4;
    const grassTex = this.track(createVoxelTileTexture('#d9f2d0', '#a7db9f', 'noise', maxAniso));
    const dirtTex = this.track(createVoxelTileTexture('#8a6240', '#6d4b2f', 'noise', maxAniso));
    const stoneTex = this.track(createVoxelTileTexture('#7e8891', '#5a636b', 'stone', maxAniso));
    const woodTex = this.track(createVoxelTileTexture('#8f5d32', '#6b4220', 'wood', maxAniso));
    const leafTex = this.track(createVoxelTileTexture('#3f8f45', '#2d6e32', 'noise', maxAniso));

    const boxGeo = this.track(new THREE.BoxGeometry(1, 1, 1));
    const grassMat = this.track(new THREE.MeshStandardMaterial({
      map: grassTex,
      color: 0x52a354,
      roughness: 0.9,
      metalness: 0.02
    }));
    const dirtMat = this.track(new THREE.MeshStandardMaterial({
      map: dirtTex,
      roughness: 0.95,
      metalness: 0.01
    }));
    const stoneMat = this.track(new THREE.MeshStandardMaterial({
      map: stoneTex,
      roughness: 0.85,
      metalness: 0.08
    }));
    const woodMat = this.track(new THREE.MeshStandardMaterial({
      map: woodTex,
      roughness: 0.8,
      metalness: 0.03
    }));
    const leafMat = this.track(new THREE.MeshStandardMaterial({
      map: leafTex,
      roughness: 0.88,
      metalness: 0.02
    }));
    const waterMat = this.track(new THREE.MeshStandardMaterial({
      color: 0x219ebc,
      roughness: 0.18,
      metalness: 0.1,
      transparent: true,
      opacity: 0.82
    }));

    this.themeMatRefs.grassMat = grassMat;
    this.themeMatRefs.waterMat = waterMat;

    const grassBlocks = [];
    const dirtBlocks = [];
    const stoneBlocks = [];
    const woodBlocks = [];
    const leafBlocks = [];
    const waterCoords = [];

    // Sculpt a rounded floating diorama island (radius ~5.6)
    for (let x = -5; x <= 5; x++) {
      for (let z = -5; z <= 5; z++) {
        const dist = Math.hypot(x * 0.94, z * 1.04);
        if (dist > 5.35) continue;

        const isStream = x === -2 && z >= -4 && z <= 4;
        const isStreamSide = (x === -3 && z >= 0 && z <= 3);
        const topY = dist < 2.2 ? 0 : (x >= 2 && z <= -1 ? 1 : 0);

        if (isStream || isStreamSide) {
          waterCoords.push({ x, y: -0.18, z });
          dirtBlocks.push({ x, y: -1, z });
          stoneBlocks.push({ x, y: -2, z });
        } else {
          grassBlocks.push({ x, y: topY, z });
          if (topY === 1) {
            dirtBlocks.push({ x, y: 0, z });
          }
          dirtBlocks.push({ x, y: -1, z });
          if (dist < 4.5) {
            stoneBlocks.push({ x, y: -2, z });
          }
        }

        // Tapered rocky floating island underside
        if (dist < 3.6) stoneBlocks.push({ x, y: -3, z });
        if (dist < 2.4 && hash2D(x, z, 3) > 0.2) stoneBlocks.push({ x, y: -4, z });
        if (dist < 1.3) stoneBlocks.push({ x, y: -5, z });
      }
    }

    // Wooden bridge crossing the stream near front-center
    for (let bx = -3; bx <= -1; bx++) {
      woodBlocks.push({ x: bx, y: 0.14, z: 1, sx: 1, sy: 0.28, sz: 1.5 });
    }
    woodBlocks.push({ x: -3.2, y: 0.55, z: 0.4, sx: 0.18, sy: 0.72, sz: 0.18 });
    woodBlocks.push({ x: -3.2, y: 0.55, z: 1.6, sx: 0.18, sy: 0.72, sz: 0.18 });
    woodBlocks.push({ x: -0.8, y: 0.55, z: 0.4, sx: 0.18, sy: 0.72, sz: 0.18 });
    woodBlocks.push({ x: -0.8, y: 0.55, z: 1.6, sx: 0.18, sy: 0.72, sz: 0.18 });

    // 2 Stylized voxel trees framing the hero character
    const addTree = (tx, baseY, tz, height = 3) => {
      for (let dy = 0; dy < height; dy++) {
        woodBlocks.push({ x: tx, y: baseY + dy, z: tz, sx: 0.78, sy: 1, sz: 0.78 });
      }
      for (let dx = -1; dx <= 1; dx++) {
        for (let dz = -1; dz <= 1; dz++) {
          for (let dy = height - 1; dy <= height; dy++) {
            if (dx === 0 && dz === 0 && dy === height - 1) continue;
            if (Math.abs(dx) === 1 && Math.abs(dz) === 1 && dy === height && hash2D(tx + dx, tz + dz, 9) > 0.5) continue;
            leafBlocks.push({ x: tx + dx, y: baseY + dy, z: tz + dz });
          }
        }
      }
      leafBlocks.push({ x: tx, y: baseY + height + 1, z: tz });
    };

    addTree(-4, 1, -2, 3);
    addTree(4, 2, -2, 3);

    // Extra decorative floating mini rock islets
    [
      { x: -6.2, y: -1.8, z: -2.2, s: 1.0 },
      { x: 6.4, y: -1.2, z: 1.4, s: 0.9 },
      { x: 0.2, y: -4.2, z: 4.1, s: 0.65 }
    ].forEach((rock) => {
      const m = new THREE.Mesh(boxGeo, stoneMat);
      m.position.set(rock.x, rock.y, rock.z);
      m.scale.set(rock.s, rock.s * 0.85, rock.s);
      m.castShadow = !this.isSoftwareGl;
      m.receiveShadow = true;
      this.islandGroup.add(m);
    });

    const addInstanced = (items, mat, tintSpread = 0.08, receiveShadow = true) => {
      if (items.length === 0) return null;
      const im = new THREE.InstancedMesh(boxGeo, mat, items.length);
      im.castShadow = !this.isSoftwareGl;
      im.receiveShadow = receiveShadow;
      items.forEach((it, idx) => {
        _v1.set(it.x, it.y, it.z);
        _scale.set(it.sx || 1, it.sy || 1, it.sz || 1);
        _mat4.compose(_v1, _quat, _scale);
        im.setMatrixAt(idx, _mat4);
        const shade = 1 - tintSpread * 0.5 + hash2D(it.x + it.y * 2, it.z, 41) * tintSpread;
        _color.setRGB(shade, shade, shade);
        im.setColorAt(idx, _color);
      });
      im.instanceMatrix.needsUpdate = true;
      if (im.instanceColor) im.instanceColor.needsUpdate = true;
      im.computeBoundingSphere();
      this.islandGroup.add(im);
      return im;
    };

    addInstanced(grassBlocks, grassMat, 0.14);
    addInstanced(dirtBlocks, dirtMat, 0.12);
    addInstanced(stoneBlocks, stoneMat, 0.16);
    addInstanced(woodBlocks, woodMat, 0.1);
    addInstanced(leafBlocks, leafMat, 0.18);

    // Individual gentle-bobbing water tiles for sparkling wave motion
    waterCoords.forEach((wc, idx) => {
      const wm = new THREE.Mesh(boxGeo, waterMat);
      wm.position.set(wc.x, wc.y, wc.z);
      wm.scale.set(1, 0.62, 1);
      wm.receiveShadow = true;
      this.islandGroup.add(wm);
      this.waterTiles.push({ mesh: wm, baseY: wc.y, phase: idx * 0.7 + wc.z * 0.6 });
    });

    // Small blooming flowers / pebbles on grass
    const flowerColors = [0xfbbf24, 0xfb7185, 0xf8fafc, 0x38bdf8];
    const flowerCoords = [
      { x: -4, y: 0.58, z: 2.2 },
      { x: -3.6, y: 0.58, z: 2.8 },
      { x: 1.9, y: 0.58, z: 2.6 },
      { x: 3.1, y: 0.58, z: 1.9 },
      { x: 2.5, y: 1.58, z: -3.4 }
    ];
    flowerCoords.forEach((fc, idx) => {
      const stem = new THREE.Mesh(
        this.track(new THREE.BoxGeometry(0.08, 0.2, 0.08)),
        leafMat
      );
      stem.position.set(fc.x, fc.y, fc.z);
      const petal = new THREE.Mesh(
        this.track(new THREE.BoxGeometry(0.2, 0.14, 0.2)),
        this.track(new THREE.MeshStandardMaterial({ color: flowerColors[idx % flowerColors.length], roughness: 0.6 }))
      );
      petal.position.set(fc.x, fc.y + 0.14, fc.z);
      this.islandGroup.add(stem, petal);
    });
  }

  buildHeroExplorer() {
    const group = new THREE.Group();
    const scale = 1.48;
    group.scale.setScalar(scale);
    // Seated cleanly on top of grass block y = 0.5
    group.position.set(0.35, 0.5, 1.35);
    group.rotation.y = -0.32;

    const skinMat = this.track(new THREE.MeshStandardMaterial({ color: 0xf1c27d, roughness: 0.72 }));
    const jacketMat = this.track(new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.55 }));
    const pantsMat = this.track(new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.82 }));
    const bootMat = this.track(new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.85 }));
    const packMat = this.track(new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.48, metalness: 0.14 }));
    const visorMat = this.track(new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.18, metalness: 0.75 }));
    const hatMat = this.track(new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.45 }));
    const scarfMat = this.track(new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.65 }));
    this.themeMatRefs.accentFlagMat = scarfMat;

    // Legs + boots
    const legGeo = this.track(new THREE.BoxGeometry(0.24, 0.52, 0.24));
    const bootGeo = this.track(new THREE.BoxGeometry(0.26, 0.14, 0.3));
    const legL = new THREE.Mesh(legGeo, pantsMat);
    legL.position.set(-0.14, 0.38, 0);
    const bootL = new THREE.Mesh(bootGeo, bootMat);
    bootL.position.set(-0.14, 0.07, 0.02);

    const legR = new THREE.Mesh(legGeo, pantsMat);
    legR.position.set(0.14, 0.38, 0);
    const bootR = new THREE.Mesh(bootGeo, bootMat);
    bootR.position.set(0.14, 0.07, 0.02);

    // Torso + explorer scarf
    const torso = new THREE.Mesh(this.track(new THREE.BoxGeometry(0.56, 0.66, 0.32)), jacketMat);
    torso.position.set(0, 0.96, 0);

    const scarf = new THREE.Mesh(this.track(new THREE.BoxGeometry(0.58, 0.12, 0.36)), scarfMat);
    scarf.position.set(0, 1.24, 0);
    const scarfTail = new THREE.Mesh(this.track(new THREE.BoxGeometry(0.15, 0.36, 0.08)), scarfMat);
    scarfTail.position.set(0.2, 1.05, -0.2);
    scarfTail.rotation.x = 0.28;

    // Backpack
    const backpack = new THREE.Mesh(this.track(new THREE.BoxGeometry(0.42, 0.48, 0.2)), packMat);
    backpack.position.set(0, 0.95, -0.24);
    const packClasp = new THREE.Mesh(
      this.track(new THREE.BoxGeometry(0.14, 0.12, 0.05)),
      this.track(new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.28, metalness: 0.8 }))
    );
    packClasp.position.set(0, 1.02, -0.35);

    // Head group pivoted at neck for lively glance motion
    const headPivot = new THREE.Group();
    headPivot.position.set(0, 1.3, 0);

    const head = new THREE.Mesh(this.track(new THREE.BoxGeometry(0.48, 0.48, 0.48)), skinMat);
    head.position.set(0, 0.24, 0);
    const visor = new THREE.Mesh(this.track(new THREE.BoxGeometry(0.4, 0.13, 0.06)), visorMat);
    visor.position.set(0, 0.27, 0.24);
    const smile = new THREE.Mesh(this.track(new THREE.BoxGeometry(0.14, 0.04, 0.03)), bootMat);
    smile.position.set(0, 0.12, 0.24);
    const cap = new THREE.Mesh(this.track(new THREE.BoxGeometry(0.52, 0.14, 0.52)), hatMat);
    cap.position.set(0, 0.5, 0);
    const brim = new THREE.Mesh(this.track(new THREE.BoxGeometry(0.48, 0.06, 0.22)), hatMat);
    brim.position.set(0, 0.44, 0.28);

    headPivot.add(head, visor, smile, cap, brim);

    // Left arm pivot (relaxed swinging pose)
    const armLPivot = new THREE.Group();
    armLPivot.position.set(-0.39, 1.2, 0);
    const armL = new THREE.Mesh(this.track(new THREE.BoxGeometry(0.2, 0.56, 0.2)), jacketMat);
    armL.position.set(0, -0.24, 0);
    armLPivot.add(armL);

    // Right arm pivot holding sky-crystal pickaxe (friendly greeting pose)
    const armRPivot = new THREE.Group();
    armRPivot.position.set(0.39, 1.2, 0);
    const armR = new THREE.Mesh(this.track(new THREE.BoxGeometry(0.2, 0.56, 0.2)), jacketMat);
    armR.position.set(0, -0.24, 0);
    const toolHandle = new THREE.Mesh(
      this.track(new THREE.BoxGeometry(0.08, 0.52, 0.08)),
      this.track(new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.78 }))
    );
    toolHandle.position.set(0.02, -0.46, 0.24);
    toolHandle.rotation.x = Math.PI / 2.4;

    const toolHead = new THREE.Mesh(
      this.track(new THREE.BoxGeometry(0.42, 0.1, 0.11)),
      this.track(new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        roughness: 0.2,
        metalness: 0.82,
        emissive: 0x0284c7,
        emissiveIntensity: 0.28
      }))
    );
    toolHead.position.set(0.02, -0.5, 0.46);
    armRPivot.add(armR, toolHandle, toolHead);
    armRPivot.rotation.x = -0.35;
    armRPivot.rotation.z = -0.18;

    group.add(legL, bootL, legR, bootR, torso, scarf, scarfTail, backpack, packClasp, headPivot, armLPivot, armRPivot);
    group.traverse((c) => {
      if (c.isMesh) {
        c.castShadow = !this.isSoftwareGl;
        c.receiveShadow = true;
      }
    });

    // Grounded contact shadow beneath the explorer
    const shadowTex = this.track(createSoftShadowTexture());
    const contactShadow = new THREE.Mesh(
      this.track(new THREE.PlaneGeometry(1.75, 1.75)),
      this.track(new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.85
      }))
    );
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.set(0.35, 0.515, 1.35);

    this.islandGroup.add(contactShadow, group);
    this.hero = {
      group,
      parts: { headPivot, armLPivot, armRPivot, scarfTail, baseY: 0.5 }
    };
  }

  buildBeaconMonument() {
    const g = new THREE.Group();
    g.position.set(2.35, 1.5, -1.6);

    const stoneMat = this.track(new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.6, metalness: 0.28 }));
    const beaconMat = this.track(new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.78,
      roughness: 0.18,
      metalness: 0.55
    }));
    const beamMat = this.track(new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.15,
      depthWrite: false
    }));
    const ringMat = this.track(new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.22, metalness: 0.85 }));

    this.themeMatRefs.beaconMat = beaconMat;
    this.themeMatRefs.beamMat = beamMat;

    const base1 = new THREE.Mesh(this.track(new THREE.BoxGeometry(1.7, 0.26, 1.7)), stoneMat);
    base1.position.y = 0.13;
    const base2 = new THREE.Mesh(this.track(new THREE.BoxGeometry(1.25, 0.34, 1.25)), stoneMat);
    base2.position.y = 0.43;
    g.add(base1, base2);

    const pillarGeo = this.track(new THREE.BoxGeometry(0.18, 1.05, 0.18));
    [[-0.48, -0.48], [0.48, -0.48], [-0.48, 0.48], [0.48, 0.48]].forEach(([px, pz]) => {
      const p = new THREE.Mesh(pillarGeo, stoneMat);
      p.position.set(px, 1.0, pz);
      g.add(p);
    });

    const core = new THREE.Mesh(this.track(new THREE.OctahedronGeometry(0.42, 0)), beaconMat);
    core.position.y = 1.6;
    const ring = new THREE.Mesh(this.track(new THREE.TorusGeometry(0.68, 0.045, 8, 28)), ringMat);
    ring.position.y = 1.6;
    ring.rotation.x = Math.PI / 2.6;

    const beam = new THREE.Mesh(this.track(new THREE.CylinderGeometry(0.18, 0.34, 7.2, 16)), beamMat);
    beam.position.y = 5.1;

    g.add(core, ring, beam);
    g.traverse((c) => {
      if (c.isMesh && c !== beam) {
        c.castShadow = !this.isSoftwareGl;
        c.receiveShadow = true;
      }
    });

    this.islandGroup.add(g);
    this.beaconParts = { core, ring, beam };
  }

  buildWorkbenchProp() {
    const g = new THREE.Group();
    g.position.set(-3.2, 0.5, -0.5);
    g.rotation.y = 0.4;

    const stoneMat = this.track(new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.72 }));
    const woodMat = this.track(new THREE.MeshStandardMaterial({ color: 0x8b5a2b, roughness: 0.78 }));
    const topMat = this.track(new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.45, metalness: 0.18 }));

    const plinth = new THREE.Mesh(this.track(new THREE.BoxGeometry(1.15, 0.14, 1.15)), stoneMat);
    plinth.position.y = 0.07;
    const body = new THREE.Mesh(this.track(new THREE.BoxGeometry(0.92, 0.6, 0.92)), woodMat);
    body.position.y = 0.44;
    const top = new THREE.Mesh(this.track(new THREE.BoxGeometry(1.08, 0.14, 1.08)), topMat);
    top.position.y = 0.8;

    const gem = new THREE.Mesh(
      this.track(new THREE.OctahedronGeometry(0.2, 0)),
      this.track(new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x0284c7,
        emissiveIntensity: 0.55,
        roughness: 0.15,
        metalness: 0.55
      }))
    );
    gem.position.set(0, 1.24, 0);

    g.add(plinth, body, top, gem);
    g.traverse((c) => {
      if (c.isMesh) {
        c.castShadow = !this.isSoftwareGl;
        c.receiveShadow = true;
      }
    });
    this.islandGroup.add(g);
    this.workbenchGem = gem;
  }

  buildChestProp() {
    const g = new THREE.Group();
    g.position.set(2.85, 0.5, 2.05);
    g.rotation.y = -0.6;

    const woodMat = this.track(new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.74 }));
    const goldMat = this.track(new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.25, metalness: 0.85 }));

    const base = new THREE.Mesh(this.track(new THREE.BoxGeometry(0.86, 0.46, 0.64)), woodMat);
    base.position.y = 0.23;
    const lid = new THREE.Mesh(this.track(new THREE.BoxGeometry(0.9, 0.22, 0.68)), woodMat);
    lid.position.y = 0.56;
    const clasp = new THREE.Mesh(this.track(new THREE.BoxGeometry(0.16, 0.18, 0.08)), goldMat);
    clasp.position.set(0, 0.46, 0.34);

    const orb = new THREE.Mesh(
      this.track(new THREE.OctahedronGeometry(0.14, 0)),
      this.track(new THREE.MeshStandardMaterial({
        color: 0xfde047,
        emissive: 0xf59e0b,
        emissiveIntensity: 0.7,
        roughness: 0.2,
        metalness: 0.5
      }))
    );
    orb.position.set(0, 1.05, 0);

    g.add(base, lid, clasp, orb);
    g.traverse((c) => {
      if (c.isMesh) {
        c.castShadow = !this.isSoftwareGl;
        c.receiveShadow = true;
      }
    });
    this.islandGroup.add(g);
    this.chestOrb = orb;
  }

  buildClouds() {
    const cloudMat = this.track(new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.95,
      metalness: 0,
      transparent: true,
      opacity: 0.88
    }));
    const puffGeo = this.track(new THREE.BoxGeometry(1, 1, 1));

    const defs = [
      { x: -10, y: 7.2, z: -12, s: 1.35, speed: 0.28 },
      { x: 4, y: 8.6, z: -16, s: 1.65, speed: 0.18 },
      { x: 14, y: 6.4, z: -10, s: 1.15, speed: 0.22 },
      { x: -2, y: 9.2, z: -20, s: 1.8, speed: 0.14 },
      { x: -14, y: 5.5, z: -6, s: 1.05, speed: 0.3 }
    ];

    defs.forEach((d) => {
      const g = new THREE.Group();
      const main = new THREE.Mesh(puffGeo, cloudMat);
      main.scale.set(3.2, 0.9, 1.8);
      const top = new THREE.Mesh(puffGeo, cloudMat);
      top.position.set(-0.5, 0.6, 0);
      top.scale.set(1.6, 0.6, 1.3);
      const side = new THREE.Mesh(puffGeo, cloudMat);
      side.position.set(1.1, -0.1, 0.25);
      side.scale.set(1.4, 0.6, 1.1);
      g.add(main, top, side);
      g.position.set(d.x, d.y, d.z);
      g.scale.setScalar(d.s);
      this.scene.add(g);
      this.clouds.push({ group: g, speed: d.speed, baseY: d.y, phase: d.x * 0.4 });
    });
  }

  buildFloatingMotes() {
    const moteGeo = this.track(new THREE.BoxGeometry(0.11, 0.11, 0.11));
    const moteMat = this.track(new THREE.MeshBasicMaterial({ color: 0xfef3c7 }));

    for (let i = 0; i < 18; i++) {
      const m = new THREE.Mesh(moteGeo, moteMat);
      const angle = (i / 18) * Math.PI * 2;
      const radius = 1.6 + hash2D(i, 7, 11) * 4.4;
      const baseY = 0.8 + hash2D(i, 3, 21) * 4.2;
      m.position.set(Math.cos(angle) * radius, baseY, Math.sin(angle) * radius);
      this.islandGroup.add(m);
      this.motes.push({
        mesh: m,
        angle,
        radius,
        speed: 0.18 + hash2D(i, 12, 5) * 0.25,
        riseSpeed: 0.35 + hash2D(i, 2, 13) * 0.4,
        phase: i * 0.7
      });
    }
  }

  handleResize() {
    if (this.disposed || !this.mountEl || !this.renderer || !this.camera) return;
    const width = this.mountEl.clientWidth || window.innerWidth;
    const height = this.mountEl.clientHeight || window.innerHeight;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
    this.positionIslandForViewport(width);
    if (this.reducedMotion) {
      this.renderer.render(this.scene, this.camera);
    }
  }

  positionIslandForViewport(width) {
    // On desktop screens keep the explorer framed to the right of the logo & CTA;
    // on narrower screens shift closer to center so nothing clips.
    const offsetX = width >= 1120 ? 2.45 : (width >= 820 ? 1.55 : 0);
    this.islandGroup.position.x = offsetX;
  }

  start() {
    if (this.disposed || this.running || !this.renderer) return;
    this.running = true;
    this.handleResize();

    if (this.reducedMotion) {
      this.applyPaletteImmediate();
      this.camera.position.set(0.8, 4.9, 14.2);
      _lookTarget.set(0.4, 1.4, 0);
      this.camera.lookAt(_lookTarget);
      this.renderer.render(this.scene, this.camera);
      return;
    }

    this.clock.start();
    const tick = () => {
      if (this.disposed || !this.running) return;
      const dt = Math.min(this.clock.getDelta(), 0.05);
      this.step(dt);
      this.renderer.render(this.scene, this.camera);

      if (this.isSoftwareGl) {
        this.afterDraw(tick);
      } else {
        this.frameId = requestAnimationFrame(tick);
      }
    };
    tick();
  }

  afterDraw(cb) {
    const gl = this.renderer?.getContext?.();
    if (!gl || typeof gl.fenceSync !== 'function') {
      this.frameId = window.setTimeout(cb, 80);
      return;
    }
    const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    const poll = () => {
      if (this.disposed || !this.running) {
        if (sync) gl.deleteSync(sync);
        return;
      }
      const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
      if (state === gl.UNSIGNALED) {
        this.frameId = window.setTimeout(poll, 5);
      } else {
        if (sync) gl.deleteSync(sync);
        this.frameId = window.setTimeout(cb, 80);
      }
    };
    this.frameId = window.setTimeout(poll, 5);
  }

  step(dt) {
    this.elapsed += dt;
    const t = this.elapsed;

    // Smoothly interpolate biome palette transitions
    const colorLambda = 1 - Math.exp(-3.5 * dt);
    this.scene.background.lerp(_targetSky, colorLambda);
    this.scene.fog.color.lerp(_targetSky, colorLambda);
    if (this.themeMatRefs.grassMat) this.themeMatRefs.grassMat.color.lerp(_targetGroundTop, colorLambda);
    if (this.themeMatRefs.waterMat) this.themeMatRefs.waterMat.color.lerp(_targetWater, colorLambda);
    if (this.themeMatRefs.beaconMat) {
      this.themeMatRefs.beaconMat.color.lerp(_targetBeacon, colorLambda);
      this.themeMatRefs.beaconMat.emissive.lerp(_targetBeacon, colorLambda);
    }
    if (this.themeMatRefs.beamMat) this.themeMatRefs.beamMat.color.lerp(_targetBeacon, colorLambda);
    if (this.themeMatRefs.accentFlagMat) this.themeMatRefs.accentFlagMat.color.lerp(_targetBeacon, colorLambda);

    // Subtle mouse parallax damping
    this.pointerSmooth.x = THREE.MathUtils.damp(this.pointerSmooth.x, this.pointerTarget.x, 2.8, dt);
    this.pointerSmooth.y = THREE.MathUtils.damp(this.pointerSmooth.y, this.pointerTarget.y, 2.8, dt);

    // Gentle floating diorama bob + slow cinematic yaw
    this.islandGroup.position.y = -0.35 + Math.sin(t * 0.72) * 0.16;
    this.islandGroup.rotation.y = Math.sin(t * 0.18) * 0.16 + this.pointerSmooth.x * 0.08;

    // Hero explorer idle life
    const { group: hg, parts } = this.hero;
    if (hg && parts.headPivot) {
      hg.position.y = parts.baseY + Math.sin(t * 2.1) * 0.025;
      parts.headPivot.rotation.y = Math.sin(t * 0.9) * 0.18 + this.pointerSmooth.x * 0.22;
      parts.headPivot.rotation.x = this.pointerSmooth.y * 0.08;
      parts.armLPivot.rotation.z = 0.08 + Math.sin(t * 1.9) * 0.06;
      parts.armRPivot.rotation.x = -0.35 + Math.sin(t * 2.4) * 0.12;
      parts.scarfTail.rotation.x = 0.28 + Math.sin(t * 3.1) * 0.14;
    }

    // Beacon crystal rotation + halo ring
    if (this.beaconParts.core) {
      this.beaconParts.core.position.y = 1.6 + Math.sin(t * 2.0) * 0.13;
      this.beaconParts.core.rotation.y += dt * 1.05;
      this.beaconParts.ring.rotation.z += dt * 0.75;
      this.beaconParts.ring.rotation.x = Math.PI / 2.6 + Math.sin(t * 1.2) * 0.12;
    }

    if (this.workbenchGem) {
      this.workbenchGem.rotation.y += dt * 1.4;
      this.workbenchGem.position.y = 1.24 + Math.sin(t * 2.6 + 1) * 0.08;
    }

    if (this.chestOrb) {
      this.chestOrb.rotation.y -= dt * 1.3;
      this.chestOrb.position.y = 1.05 + Math.sin(t * 2.3 + 2) * 0.09;
    }

    // Animated water ripples
    for (let i = 0; i < this.waterTiles.length; i++) {
      const wt = this.waterTiles[i];
      wt.mesh.position.y = wt.baseY + Math.sin(t * 2.1 + wt.phase) * 0.045;
    }

    // Drifting clouds
    for (let i = 0; i < this.clouds.length; i++) {
      const cl = this.clouds[i];
      cl.group.position.x += cl.speed * dt;
      if (cl.group.position.x > 19) cl.group.position.x = -19;
      cl.group.position.y = cl.baseY + Math.sin(t * 0.45 + cl.phase) * 0.22;
    }

    // Rising golden motes
    for (let i = 0; i < this.motes.length; i++) {
      const m = this.motes[i];
      m.angle += m.speed * dt * 0.35;
      const yCycle = ((t * m.riseSpeed + m.phase) % 5.2);
      m.mesh.position.set(
        Math.cos(m.angle) * m.radius,
        0.9 + yCycle,
        Math.sin(m.angle) * m.radius
      );
      m.mesh.rotation.y += dt * 1.6;
    }

    // Smooth camera drift
    const camGoalX = 0.8 + Math.sin(t * 0.22) * 0.8 + this.pointerSmooth.x * 0.55;
    const camGoalY = 4.95 + Math.sin(t * 0.32) * 0.26 - this.pointerSmooth.y * 0.35;
    const camGoalZ = 14.0 + Math.cos(t * 0.18) * 0.45;
    this.camera.position.x = THREE.MathUtils.damp(this.camera.position.x, camGoalX, 2.5, dt);
    this.camera.position.y = THREE.MathUtils.damp(this.camera.position.y, camGoalY, 2.5, dt);
    this.camera.position.z = THREE.MathUtils.damp(this.camera.position.z, camGoalZ, 2.5, dt);
    _lookTarget.set(0.35, 1.45, 0);
    this.camera.lookAt(_lookTarget);
  }

  stop() {
    this.running = false;
    cancelAnimationFrame(this.frameId);
    clearTimeout(this.frameId);
  }

  dispose() {
    this.disposed = true;
    this.stop();
    window.removeEventListener('resize', this._onResize);
    window.removeEventListener('pointermove', this._onPointerMove);
    this.geometries.forEach((g) => g.dispose());
    this.materials.forEach((m) => m.dispose());
    this.textures.forEach((t) => t.dispose());
    if (this.scene?.environment) {
      this.scene.environment.dispose();
    }
    if (this.renderer) {
      this.renderer.dispose();
      this.renderer.domElement?.remove();
    }
  }
}
