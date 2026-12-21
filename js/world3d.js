import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { soundEngine } from './audio.js';

// Pre-allocated scratch math helpers (zero GC inside animation loop)
const _v1 = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _v3 = new THREE.Vector3();
const _camGoal = new THREE.Vector3();
const _lookGoal = new THREE.Vector3();
const _mat4 = new THREE.Matrix4();
const _quat = new THREE.Quaternion();
const _scale = new THREE.Vector3(1, 1, 1);
const _color = new THREE.Color();

const WORLD_HALF = 18;
const MAX_TERRAIN_HEIGHT = 8;
const PLAYER_RADIUS = 0.32;
const PLAYER_HEIGHT = 1.78;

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

function hash2D(x, z, seed) {
  let n = Math.sin(x * 127.1 + z * 311.7 + seed * 74.7) * 43758.5453123;
  return n - Math.floor(n);
}

function smoothNoise(x, z, seed) {
  const ix = Math.floor(x);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fz = z - iz;
  const ux = fx * fx * (3 - 2 * fx);
  const uz = fz * fz * (3 - 2 * fz);
  const a = hash2D(ix, iz, seed);
  const b = hash2D(ix + 1, iz, seed);
  const c = hash2D(ix, iz + 1, seed);
  const d = hash2D(ix + 1, iz + 1, seed);
  return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz;
}

function createVoxelTexture(baseHex, accentHex, pattern = 'noise', maxAniso = 4) {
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
      const r = hash2D(x * 3, y * 5, 19);
      if (pattern === 'stone' && (y % 4 === 0 || (x + (y >> 2) * 4) % 8 === 0)) {
        ctx.fillStyle = cAcc.clone().multiplyScalar(0.85).getStyle();
        ctx.fillRect(x, y, 1, 1);
      } else if (pattern === 'wood' && x % 3 === 0) {
        ctx.fillStyle = cAcc.getStyle();
        ctx.fillRect(x, y, 1, 1);
      } else if (pattern === 'ore' && ((x >= 4 && x <= 6 && y >= 4 && y <= 7) || (x >= 9 && x <= 11 && y >= 8 && y <= 11))) {
        ctx.fillStyle = accentHex;
        ctx.fillRect(x, y, 1, 1);
      } else if (pattern === 'brick' && (x === 0 || y === 0 || x === 15 || y === 15)) {
        ctx.fillStyle = cAcc.getStyle();
        ctx.fillRect(x, y, 1, 1);
      } else if (r > 0.62) {
        ctx.fillStyle = cAcc.clone().lerp(cBase, 0.55).getStyle();
        ctx.fillRect(x, y, 1, 1);
      } else if (r < 0.2) {
        ctx.fillStyle = cBase.clone().multiplyScalar(0.88).getStyle();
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

export class VoxelWorldEngine {
  constructor(mountEl, callbacks = {}) {
    this.mountEl = mountEl;
    this.callbacks = callbacks;
    this.isSoftwareGl = detectSoftwareGl();
    this.qualityMode = this.isSoftwareGl ? 'performance' : 'balanced';

    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.clock = new THREE.Clock();
    this.frameId = 0;
    this.disposed = false;

    this.worldData = null;
    this.worldState = { missions: {}, tools: {}, inventory: {}, isMissionEnabled: () => true };
    this.workbenchEntry = null;
    this.blocks = new Map(); // key "x,y,z" -> { x, y, z, type, userPlaced }
    this.instancedGroups = new Map();
    this.textures = [];
    this.materials = [];
    this.geometries = [];
    this.worldGroup = new THREE.Group();

    // Interactive entities & solid prop colliders
    this.interactables = []; // { id, kind, pos, mesh, data, collected/solved }
    this.propColliders = []; // { minX, maxX, minY, maxY, minZ, maxZ }
    this.blueprintSlots = []; // { x, y, z, mesh, filled }
    this.raycastTargets = [];
    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();

    // Player physics & state
    this.player = {
      group: null,
      parts: {},
      pos: new THREE.Vector3(0, 4, 4),
      vel: new THREE.Vector3(0, 0, 0),
      yaw: Math.PI,
      onGround: false,
      walkPhase: 0,
      stepTimer: 0
    };

    // Camera state
    this.cameraMode = 'third'; // 'third' | 'first'
    this.camYaw = 0;
    this.camPitch = 0.42;
    this.camDist = 11.5;
    this.camCurrentPos = new THREE.Vector3(0, 10, 15);
    this.camCurrentLook = new THREE.Vector3(0, 2, 0);
    this.isDragging = false;
    this.dragMoved = false;
    this.dragStart = { x: 0, y: 0 };

    // Input & Mode
    this.keys = {};
    this.actionMode = 'interact'; // 'interact' | 'mine' | 'build'
    this.selectedBuildType = 'stone';
    this.nearestTarget = null;
    this.selectionRing = null;

    this.initRenderer();
    this.bindEvents();
  }

  initRenderer() {
    const width = this.mountEl.clientWidth || window.innerWidth;
    const height = this.mountEl.clientHeight || window.innerHeight;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(58, width / height, 0.1, 140);

    this.renderer = new THREE.WebGLRenderer({
      antialias: !this.isSoftwareGl,
      powerPreference: 'high-performance'
    });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(this.isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 1.5));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.shadowMap.enabled = !this.isSoftwareGl;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.mountEl.innerHTML = '';
    this.mountEl.appendChild(this.renderer.domElement);

    // Studio procedural environment reflection
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();

    // 3-point warm/cool outdoor rig
    this.hemiLight = new THREE.HemisphereLight(0xcbe8ff, 0x6b5344, 0.72);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight(0xfff4dc, 1.45);
    this.sunLight.position.set(18, 28, 14);
    this.sunLight.castShadow = !this.isSoftwareGl;
    this.sunLight.shadow.mapSize.width = 1024;
    this.sunLight.shadow.mapSize.height = 1024;
    this.sunLight.shadow.camera.near = 2;
    this.sunLight.shadow.camera.far = 70;
    const d = 24;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.sunLight.shadow.bias = -0.0005;
    this.sunLight.shadow.normalBias = 0.02;
    this.scene.add(this.sunLight);

    this.rimLight = new THREE.DirectionalLight(0x90cdf4, 0.38);
    this.rimLight.position.set(-16, 12, -18);
    this.scene.add(this.rimLight);

    this.scene.add(this.worldGroup);
    this.createPlayerAvatar();
    this.createSelectionRing();
  }

  setQualityMode(mode) {
    this.qualityMode = mode;
    const isPerf = mode === 'performance' || this.isSoftwareGl;
    this.renderer.setPixelRatio(isPerf ? 1 : Math.min(window.devicePixelRatio || 1, 1.75));
    this.renderer.shadowMap.enabled = !isPerf;
    this.sunLight.castShadow = !isPerf;
  }

  setCameraMode(mode) {
    this.cameraMode = mode;
    if (this.player.group) {
      this.player.group.visible = mode !== 'first';
    }
  }

  setActionMode(mode, buildType = 'stone') {
    this.actionMode = mode;
    if (buildType) this.selectedBuildType = buildType;
  }

  createSelectionRing() {
    const geo = new THREE.RingGeometry(0.65, 0.82, 24);
    geo.rotateX(-Math.PI / 2);
    const mat = new THREE.MeshBasicMaterial({
      color: 0xfbbf24,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.9
    });
    this.selectionRing = new THREE.Mesh(geo, mat);
    this.selectionRing.visible = false;
    this.scene.add(this.selectionRing);
  }

  createPlayerAvatar() {
    const group = new THREE.Group();
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xf1c27d, roughness: 0.72 });
    const jacketMat = new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.55 });
    const pantsMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.8 });
    const packMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.5, metalness: 0.15 });
    const visorMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.2, metalness: 0.6 });
    const hatMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.45 });

    // Legs (pivoted at hip y=0.65)
    const legGeo = new THREE.BoxGeometry(0.24, 0.62, 0.24);
    const legL = new THREE.Mesh(legGeo, pantsMat);
    legL.position.set(-0.14, 0.31, 0);
    legL.castShadow = true;
    const legR = new THREE.Mesh(legGeo, pantsMat);
    legR.position.set(0.14, 0.31, 0);
    legR.castShadow = true;

    // Torso
    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.66, 0.3), jacketMat);
    torso.position.set(0, 0.95, 0);
    torso.castShadow = true;

    // Backpack
    const backpack = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.48, 0.18), packMat);
    backpack.position.set(0, 0.96, -0.22);
    backpack.castShadow = true;

    // Head + Visor + Explorer Cap
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.46, 0.46), skinMat);
    head.position.set(0, 1.52, 0);
    head.castShadow = true;

    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.12, 0.06), visorMat);
    visor.position.set(0, 1.54, 0.23);

    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.14, 0.52), hatMat);
    cap.position.set(0, 1.76, 0.03);
    cap.castShadow = true;

    // Arms
    const armGeo = new THREE.BoxGeometry(0.2, 0.56, 0.2);
    const armL = new THREE.Mesh(armGeo, jacketMat);
    armL.position.set(-0.38, 0.96, 0);
    armL.castShadow = true;

    const armR = new THREE.Mesh(armGeo, jacketMat);
    armR.position.set(0.38, 0.96, 0);
    armR.castShadow = true;

    // Held mini pickaxe/tool accent on right hand (upgrades visually as tools are crafted)
    const toolHandleMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.75 });
    const toolHandle = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.36, 0.08),
      toolHandleMat
    );
    toolHandle.position.set(0.38, 0.72, 0.2);
    toolHandle.rotation.x = Math.PI / 3;

    const toolHeadMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      roughness: 0.38,
      metalness: 0.6,
      emissive: 0x000000,
      emissiveIntensity: 0
    });
    const toolHead = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.09, 0.09),
      toolHeadMat
    );
    toolHead.position.set(0.38, 0.65, 0.36);

    const toolGemMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.9,
      roughness: 0.15,
      metalness: 0.4
    });
    const toolGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.08, 0), toolGemMat);
    toolGem.position.set(0.38, 0.73, 0.42);
    toolGem.visible = false;

    group.add(legL, legR, torso, backpack, head, visor, cap, armL, armR, toolHandle, toolHead, toolGem);
    this.player.group = group;
    this.player.parts = { legL, legR, armL, armR, toolHandle, toolHead, toolHeadMat, toolGem, toolGemMat };
    this.scene.add(group);
  }

  clearWorld() {
    while (this.worldGroup.children.length > 0) {
      this.worldGroup.remove(this.worldGroup.children[0]);
    }
    this.instancedGroups.forEach((im) => im.geometry?.dispose());
    this.instancedGroups.clear();
    this.geometries.forEach((g) => g.dispose());
    this.materials.forEach((m) => m.dispose());
    this.textures.forEach((t) => t.dispose());
    this.geometries = [];
    this.materials = [];
    this.textures = [];
    this.blocks.clear();
    this.interactables = [];
    this.propColliders = [];
    this.blueprintSlots = [];
    this.raycastTargets = [];
    this.workbenchEntry = null;
  }

  keyOf(x, y, z) {
    return `${x},${y},${z}`;
  }

  getBlock(x, y, z) {
    return this.blocks.get(this.keyOf(x, y, z)) || null;
  }

  getSurfaceY(x, z) {
    for (let y = MAX_TERRAIN_HEIGHT + 4; y >= 0; y--) {
      const b = this.getBlock(x, y, z);
      if (b && b.type !== 'water') return y;
    }
    return 1;
  }

  loadWorld(worldDef, progressOrMissions = {}) {
    this.clearWorld();
    this.worldData = worldDef;
    const isRichState = progressOrMissions && (
      'missions' in progressOrMissions ||
      'tools' in progressOrMissions ||
      'inventory' in progressOrMissions
    );
    const missionProgress = isRichState ? (progressOrMissions.missions || {}) : (progressOrMissions || {});
    const toolsState = isRichState ? (progressOrMissions.tools || {}) : {};
    const inventoryState = isRichState ? (progressOrMissions.inventory || {}) : {};
    const isMissionEnabled = isRichState && typeof progressOrMissions.missionEnabledFn === 'function'
      ? progressOrMissions.missionEnabledFn
      : () => true;
    this.worldState = { missions: missionProgress, tools: toolsState, inventory: inventoryState, isMissionEnabled };
    const biome = worldDef.biome;

    this.scene.background = new THREE.Color(biome.skyColor);
    this.scene.fog = new THREE.Fog(biome.fogColor, 26, 58);

    const maxAniso = this.renderer.capabilities.getMaxAnisotropy();

    // Procedural block materials
    const tGrass = createVoxelTexture(biome.groundTop, '#347436', 'noise', maxAniso);
    const tDirt = createVoxelTexture(biome.groundSide, '#543b24', 'noise', maxAniso);
    const tStone = createVoxelTexture(biome.rock, '#475569', 'stone', maxAniso);
    const tWood = createVoxelTexture(biome.treeTrunk, '#3f2612', 'wood', maxAniso);
    const tLeaf = createVoxelTexture(biome.treeLeaf, '#2d6a31', 'noise', maxAniso);
    const tOre = createVoxelTexture(biome.rock, biome.accentBlock, 'ore', maxAniso);
    const tBuilt = createVoxelTexture(biome.accentBlock, '#fef3c7', 'brick', maxAniso);
    const tWater = createVoxelTexture(biome.water, '#60a5fa', 'noise', maxAniso);
    this.textures.push(tGrass, tDirt, tStone, tWood, tLeaf, tOre, tBuilt, tWater);

    this.blockMaterials = {
      grass: new THREE.MeshStandardMaterial({ map: tGrass, roughness: 0.88, metalness: 0.02 }),
      dirt: new THREE.MeshStandardMaterial({ map: tDirt, roughness: 0.92, metalness: 0.0 }),
      stone: new THREE.MeshStandardMaterial({ map: tStone, roughness: 0.78, metalness: 0.08 }),
      wood: new THREE.MeshStandardMaterial({ map: tWood, roughness: 0.85, metalness: 0.02 }),
      leaves: new THREE.MeshStandardMaterial({ map: tLeaf, roughness: 0.9, metalness: 0.0 }),
      ore: new THREE.MeshStandardMaterial({
        map: tOre,
        roughness: 0.35,
        metalness: 0.45,
        emissive: new THREE.Color(biome.accentBlock),
        emissiveIntensity: 0.16
      }),
      built: new THREE.MeshStandardMaterial({
        map: tBuilt,
        roughness: 0.4,
        metalness: 0.25
      }),
      water: new THREE.MeshStandardMaterial({
        map: tWater,
        roughness: 0.15,
        metalness: 0.15,
        transparent: true,
        opacity: 0.82
      })
    };
    Object.values(this.blockMaterials).forEach((m) => this.materials.push(m));

    // 1. Generate procedural terrain heightfield
    const heights = new Map();
    for (let x = -WORLD_HALF; x < WORLD_HALF; x++) {
      for (let z = -WORLD_HALF; z < WORLD_HALF; z++) {
        const distCenter = Math.hypot(x, z);
        const n1 = smoothNoise(x * 0.12, z * 0.12, biome.seed);
        const n2 = smoothNoise(x * 0.26, z * 0.26, biome.seed + 31);
        let h = Math.round(1 + n1 * 2.4 + n2 * 1.1);

        // Flatten central plaza for spawn and workbench
        if (distCenter < 5) h = 2;

        // River / canyon channel across x = -10..-8 or z = 2..4 depending on world
        if (worldDef.id === 'matematica' && x >= -12 && x <= -8 && z >= -2 && z <= 6) {
          h = 0; // canyon river under bridge
        }

        // Natural perimeter cliff ring around outer edges (no floating void edge)
        if (Math.abs(x) >= WORLD_HALF - 2 || Math.abs(z) >= WORLD_HALF - 2) {
          h = Math.max(h, 4 + Math.round(n2 * 3));
        }

        heights.set(`${x},${z}`, h);
        for (let y = 0; y <= h; y++) {
          let type = 'dirt';
          if (y === h) {
            type = h >= 5 ? 'stone' : 'grass';
          } else if (y === 0) {
            type = 'stone';
          }
          if (y === h && h > 2 && hash2D(x, z, biome.seed + 9) > 0.93) {
            type = 'ore';
          }
          this.blocks.set(this.keyOf(x, y, z), { x, y, z, type, userPlaced: false });
        }

        // Fill water in low canyon
        if (h === 0) {
          this.blocks.set(this.keyOf(x, 1, z), { x, y: 1, z, type: 'water', userPlaced: false });
        }
      }
    }

    // Reserve landmark coordinates so trees never spawn over chests or beacons
    const reservedCoords = new Set(['0,1', '0,4']);
    for (const mission of worldDef.missions) {
      if (mission.beaconPos) {
        reservedCoords.add(`${mission.beaconPos.x},${mission.beaconPos.z}`);
      }
      if (mission.chestPositions) {
        mission.chestPositions.forEach((ch) => reservedCoords.add(`${ch.x},${ch.z}`));
      }
    }

    // 2. Procedural voxel trees on safe perimeter / ridges
    for (let x = -WORLD_HALF + 2; x < WORLD_HALF - 2; x += 3) {
      for (let z = -WORLD_HALF + 2; z < WORLD_HALF - 2; z += 3) {
        if (Math.hypot(x, z) < 6) continue;
        if (worldDef.id === 'matematica' && x >= -13 && x <= -7) continue;
        let nearLandmark = false;
        for (let dx = -1; dx <= 1 && !nearLandmark; dx++) {
          for (let dz = -1; dz <= 1; dz++) {
            if (reservedCoords.has(`${x + dx},${z + dz}`)) {
              nearLandmark = true;
              break;
            }
          }
        }
        if (nearLandmark) continue;
        const r = hash2D(x, z, biome.seed + 77);
        if (r > 0.72) {
          const base = heights.get(`${x},${z}`) || 2;
          if (base >= 2 && base <= 4) {
            this.placeTree(x, base + 1, z);
          }
        }
      }
    }

    // 3. Build culled InstancedMeshes
    this.rebuildTerrainInstances();

    // 4. Add Crafting Workbench near spawn (0, y, 1) with visual tool pedestals
    this.addWorkbench(0, 1, toolsState);

    // 5. Add Clue Chests, Buildable Blueprints & Challenge Beacons from missions
    for (const mission of worldDef.missions) {
      const solved = Boolean(missionProgress[mission.id]?.completed);
      if (mission.requiresVoxelBuild) {
        this.createBridgeBlueprint(mission.id, solved);
      }

      if (mission.chestPositions) {
        mission.chestPositions.forEach((ch, idx) => {
          const cy = this.getSurfaceY(ch.x, ch.z);
          const alreadyCollected = solved || (inventoryState[ch.itemId] || 0) > 0;
          this.addChest({
            id: `${mission.id}_chest_${idx}`,
            missionId: mission.id,
            x: ch.x,
            y: cy + 1,
            z: ch.z,
            itemId: ch.itemId,
            label: ch.label,
            clue: ch.clue,
            collected: alreadyCollected
          });
        });
      }

      if (mission.beaconPos) {
        const by = this.getSurfaceY(mission.beaconPos.x, mission.beaconPos.z);
        this.addBeacon({
          id: `beacon_${mission.id}`,
          mission,
          x: mission.beaconPos.x,
          y: by + 1,
          z: mission.beaconPos.z,
          solved
        });
      }
    }

    this.syncProgress(this.worldState);

    // Reset player on central plaza
    const spawnY = this.getSurfaceY(0, 4) + 1.1;
    this.player.pos.set(0, spawnY, 4);
    this.player.vel.set(0, 0, 0);
    this.camYaw = 0;
    this.camCurrentPos.set(0, spawnY + 6, 14);
    this.camCurrentLook.set(0, spawnY + 1, 4);
    this.updatePlayerTransform(0.016);
  }

  placeTree(tx, baseY, tz) {
    for (let dy = 0; dy < 3; dy++) {
      this.blocks.set(this.keyOf(tx, baseY + dy, tz), { x: tx, y: baseY + dy, z: tz, type: 'wood', userPlaced: false });
    }
    for (let dx = -1; dx <= 1; dx++) {
      for (let dz = -1; dz <= 1; dz++) {
        for (let dy = 2; dy <= 3; dy++) {
          if (dx === 0 && dz === 0 && dy === 2) continue;
          const k = this.keyOf(tx + dx, baseY + dy, tz + dz);
          if (!this.blocks.has(k)) {
            this.blocks.set(k, { x: tx + dx, y: baseY + dy, z: tz + dz, type: 'leaves', userPlaced: false });
          }
        }
      }
    }
    this.blocks.set(this.keyOf(tx, baseY + 4, tz), { x: tx, y: baseY + 4, z: tz, type: 'leaves', userPlaced: false });
  }

  isBlockExposed(x, y, z) {
    if (y === 0) return false;
    const dirs = [
      [1, 0, 0], [-1, 0, 0],
      [0, 1, 0], [0, -1, 0],
      [0, 0, 1], [0, 0, -1]
    ];
    for (const [dx, dy, dz] of dirs) {
      const nb = this.getBlock(x + dx, y + dy, z + dz);
      if (!nb || nb.type === 'water') return true;
    }
    return false;
  }

  rebuildTerrainInstances() {
    this.instancedGroups.forEach((im) => {
      this.worldGroup.remove(im);
      im.geometry?.dispose();
    });
    this.instancedGroups.clear();

    const buckets = {};
    for (const b of this.blocks.values()) {
      if (!this.isBlockExposed(b.x, b.y, b.z) && !b.userPlaced) continue;
      if (!buckets[b.type]) buckets[b.type] = [];
      buckets[b.type].push(b);
    }

    const boxGeo = new THREE.BoxGeometry(1, 1, 1);
    this.geometries.push(boxGeo);

    for (const [type, list] of Object.entries(buckets)) {
      const mat = this.blockMaterials[type] || this.blockMaterials.stone;
      const im = new THREE.InstancedMesh(boxGeo, mat, list.length);
      im.castShadow = type !== 'water';
      im.receiveShadow = true;
      im.userData.blockType = type;
      im.userData.instances = list;

      for (let i = 0; i < list.length; i++) {
        const b = list[i];
        _v1.set(b.x, b.y, b.z);
        _mat4.compose(_v1, _quat, _scale);
        im.setMatrixAt(i, _mat4);

        const jitter = 0.94 + hash2D(b.x + b.y, b.z, 55) * 0.12;
        _color.setRGB(jitter, jitter, jitter);
        im.setColorAt(i, _color);
      }
      im.instanceMatrix.needsUpdate = true;
      if (im.instanceColor) im.instanceColor.needsUpdate = true;
      im.computeBoundingSphere();

      this.worldGroup.add(im);
      this.instancedGroups.set(type, im);
    }

    this.refreshRaycastTargets();
  }

  refreshRaycastTargets() {
    this.raycastTargets = [];
    this.instancedGroups.forEach((im) => this.raycastTargets.push(im));
    this.interactables.forEach((item) => {
      if (item.hitbox) this.raycastTargets.push(item.hitbox);
    });
    this.blueprintSlots.forEach((slot) => {
      if (!slot.filled && slot.mesh) this.raycastTargets.push(slot.mesh);
    });
  }

  addWorkbench(x, z, toolsState = {}) {
    const y = this.getSurfaceY(x, z) + 0.5;
    const g = new THREE.Group();
    g.position.set(x, y, z);

    const stoneMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.7 });
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x8b5a2b, roughness: 0.75 });
    const topMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.45, metalness: 0.15 });
    const metalMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.25, metalness: 0.85 });

    const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.16, 1.4), stoneMat);
    plinth.position.y = 0.08;
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.72, 1.1), woodMat);
    body.position.y = 0.52;
    const tableTop = new THREE.Mesh(new THREE.BoxGeometry(1.28, 0.14, 1.28), topMat);
    tableTop.position.y = 0.94;
    const anvil = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.2, 0.26), metalMat);
    anvil.position.set(-0.28, 1.1, 0.2);

    const gem = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.22, 0),
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        roughness: 0.15,
        metalness: 0.5,
        emissive: 0x0284c7,
        emissiveIntensity: 0.55
      })
    );
    gem.position.set(0.22, 1.42, -0.15);

    // Subtle cyan ground halo around workbench
    const groundHaloGeo = new THREE.RingGeometry(0.86, 1.0, 28);
    groundHaloGeo.rotateX(-Math.PI / 2);
    const groundHalo = new THREE.Mesh(
      groundHaloGeo,
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide, transparent: true, opacity: 0.42, depthWrite: false })
    );
    groundHalo.position.y = 0.03;

    // Floating semicircle rack displaying built vs pending world tools
    const toolDefs = Object.values(this.worldData?.toolCatalog || {});
    const toolDisplays = [];
    const palette = [0x38bdf8, 0xfbbf24, 0x34d399, 0xa78bfa, 0xfb923c, 0x2dd4bf];
    const displayGeo = new THREE.OctahedronGeometry(0.11, 0);
    this.geometries.push(groundHaloGeo, displayGeo);

    toolDefs.forEach((td, idx) => {
      const count = toolDefs.length;
      const span = Math.min(Math.PI * 0.95, Math.max(0.7, (count - 1) * 0.42));
      const angle = count === 1 ? 0 : -span / 2 + (idx / (count - 1)) * span;
      const radius = 0.92;
      const mat = new THREE.MeshStandardMaterial({
        color: 0x64748b,
        emissive: 0x000000,
        emissiveIntensity: 0,
        roughness: 0.25,
        metalness: 0.5,
        transparent: true,
        opacity: 0.35
      });
      this.materials.push(mat);
      const orb = new THREE.Mesh(displayGeo, mat);
      orb.position.set(Math.sin(angle) * radius, 1.55, -Math.cos(angle) * radius * 0.55 - 0.1);
      g.add(orb);
      toolDisplays.push({
        id: td.id,
        name: td.name,
        mesh: orb,
        mat,
        baseY: 1.55,
        phase: idx * 0.9,
        colorHex: palette[idx % palette.length]
      });
    });

    const hitbox = new THREE.Mesh(
      new THREE.BoxGeometry(1.5, 1.9, 1.5),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hitbox.position.y = 0.95;

    g.add(plinth, body, tableTop, anvil, gem, groundHalo, hitbox);
    g.traverse((c) => { if (c.isMesh && c !== hitbox && c !== groundHalo) { c.castShadow = true; c.receiveShadow = true; } });
    this.worldGroup.add(g);

    const entry = {
      id: 'workbench',
      kind: 'workbench',
      status: 'workbench',
      label: 'Mesa de Crafteo',
      pos: new THREE.Vector3(x, y + 0.5, z),
      group: g,
      animPart: gem,
      toolDisplays,
      groundHalo,
      hitbox
    };
    hitbox.userData.interactable = entry;
    this.workbenchEntry = entry;
    this.interactables.push(entry);
    this.propColliders.push({
      minX: x - 0.72,
      maxX: x + 0.72,
      minY: y,
      maxY: y + 1.08,
      minZ: z - 0.72,
      maxZ: z + 0.72
    });
    this.applyWorkbenchVisual(toolsState);
    this.refreshRaycastTargets();
  }

  applyWorkbenchVisual(toolsState = {}) {
    if (!this.workbenchEntry) return;
    let builtCount = 0;
    const total = this.workbenchEntry.toolDisplays.length;
    for (const disp of this.workbenchEntry.toolDisplays) {
      const owned = Boolean(toolsState[disp.id]);
      if (owned) {
        builtCount++;
        disp.mat.color.setHex(disp.colorHex);
        disp.mat.emissive.setHex(disp.colorHex);
        disp.mat.emissiveIntensity = 0.85;
        disp.mat.opacity = 1.0;
        disp.mat.wireframe = false;
        disp.mesh.scale.setScalar(1.25);
      } else {
        disp.mat.color.setHex(0x94a3b8);
        disp.mat.emissive.setHex(0x000000);
        disp.mat.emissiveIntensity = 0;
        disp.mat.opacity = 0.35;
        disp.mat.wireframe = true;
        disp.mesh.scale.setScalar(0.85);
      }
    }
    this.workbenchEntry.label = total > 0
      ? `Mesa de Crafteo · ${builtCount}/${total} herramientas`
      : 'Mesa de Crafteo';
    this.applyAvatarToolVisual(toolsState);
  }

  applyAvatarToolVisual(toolsState = {}) {
    const parts = this.player?.parts;
    if (!parts?.toolHeadMat) return;
    const toolDefs = Object.values(this.worldData?.toolCatalog || {});
    const builtCount = toolDefs.filter((t) => Boolean(toolsState[t.id])).length;
    const accent = this.worldData?.accent || '#38bdf8';

    if (builtCount === 0) {
      parts.toolHeadMat.color.setHex(0x94a3b8);
      parts.toolHeadMat.emissive.setHex(0x000000);
      parts.toolHeadMat.emissiveIntensity = 0;
      if (parts.toolGem) parts.toolGem.visible = false;
    } else if (toolDefs.length > 0 && builtCount >= toolDefs.length) {
      parts.toolHeadMat.color.setHex(0xfbbf24);
      parts.toolHeadMat.emissive.setHex(0xf59e0b);
      parts.toolHeadMat.emissiveIntensity = 0.55;
      if (parts.toolGem) {
        parts.toolGem.visible = true;
        parts.toolGemMat.color.setHex(0x10b981);
        parts.toolGemMat.emissive.setHex(0x10b981);
      }
    } else {
      parts.toolHeadMat.color.set(accent);
      parts.toolHeadMat.emissive.set(accent);
      parts.toolHeadMat.emissiveIntensity = 0.38;
      if (parts.toolGem) {
        parts.toolGem.visible = true;
        parts.toolGemMat.color.set(accent);
        parts.toolGemMat.emissive.set(accent);
      }
    }
  }

  addChest({ id, missionId, x, y, z, itemId, label, clue, collected = false }) {
    const g = new THREE.Group();
    g.position.set(x, y - 0.5, z);

    const woodMat = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.72 });
    const trimMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.3, metalness: 0.8 });

    const base = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.48, 0.68), woodMat);
    base.position.y = 0.24;
    const lid = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.24, 0.72), woodMat);
    lid.position.y = 0.6;
    const clasp = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.18, 0.08), trimMat);
    clasp.position.set(0, 0.48, 0.36);

    const orb = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.18, 0),
      new THREE.MeshStandardMaterial({
        color: 0xfbbf24,
        emissive: 0xf59e0b,
        emissiveIntensity: 0.75,
        roughness: 0.18,
        metalness: 0.45
      })
    );
    orb.position.set(0, 1.18, 0);

    // Subtle vertical shimmer so undiscovered chests read clearly across terrain
    const shimmerMat = new THREE.MeshBasicMaterial({
      color: 0xfbbf24,
      transparent: true,
      opacity: 0.16,
      depthWrite: false
    });
    const shimmer = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.18, 2.8, 8), shimmerMat);
    shimmer.position.y = 1.9;

    const groundRingGeo = new THREE.RingGeometry(0.62, 0.74, 24);
    groundRingGeo.rotateX(-Math.PI / 2);
    const groundRingMat = new THREE.MeshBasicMaterial({
      color: 0xfbbf24,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.68,
      depthWrite: false
    });
    const groundRing = new THREE.Mesh(groundRingGeo, groundRingMat);
    groundRing.position.y = 0.03;

    this.geometries.push(groundRingGeo);
    this.materials.push(woodMat, trimMat, shimmerMat, groundRingMat);

    const hitbox = new THREE.Mesh(
      new THREE.BoxGeometry(1.15, 1.5, 1.15),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hitbox.position.y = 0.75;

    g.add(base, lid, clasp, orb, shimmer, groundRing, hitbox);
    g.traverse((c) => { if (c.isMesh && c !== hitbox && c !== shimmer && c !== groundRing) { c.castShadow = true; c.receiveShadow = true; } });
    this.worldGroup.add(g);

    const entry = {
      id,
      kind: 'chest',
      missionId,
      itemId,
      rawLabel: label,
      label: `Cofre: ${label}`,
      clue,
      collected: false,
      collectedAlreadyRecorded: collected,
      status: 'active',
      pos: new THREE.Vector3(x, y, z),
      group: g,
      woodMat,
      trimMat,
      lid,
      animPart: orb,
      shimmer,
      groundRing,
      groundRingMat,
      hitbox
    };
    this.applyChestVisual(entry, collected);
    hitbox.userData.interactable = entry;
    this.interactables.push(entry);
    this.propColliders.push({
      minX: x - 0.45,
      maxX: x + 0.45,
      minY: y - 0.5,
      maxY: y + 0.28,
      minZ: z - 0.36,
      maxZ: z + 0.36
    });
    this.refreshRaycastTargets();
  }

  applyChestVisual(entry, collected) {
    entry.collected = Boolean(collected);
    entry.status = collected ? 'collected' : 'active';
    if (collected) {
      entry.lid.rotation.x = -0.78;
      entry.lid.position.y = 0.74;
      entry.lid.position.z = -0.22;
      entry.animPart.visible = false;
      entry.shimmer.visible = false;
      entry.woodMat.color.setHex(0x5c3c24);
      entry.trimMat.color.setHex(0x10b981);
      entry.groundRingMat.color.setHex(0x10b981);
      entry.groundRingMat.opacity = 0.32;
      entry.label = `Cofre abierto: ${entry.rawLabel}`;
    } else {
      entry.lid.rotation.x = 0;
      entry.lid.position.y = 0.6;
      entry.lid.position.z = 0;
      entry.animPart.visible = true;
      entry.shimmer.visible = true;
      entry.woodMat.color.setHex(0x92400e);
      entry.trimMat.color.setHex(0xfbbf24);
      entry.groundRingMat.color.setHex(0xfbbf24);
      entry.groundRingMat.opacity = 0.68;
      entry.label = `Cofre por descubrir: ${entry.rawLabel}`;
    }
  }

  addBeacon({ id, mission, x, y, z, solved }) {
    const g = new THREE.Group();
    g.position.set(x, y - 0.5, z);

    const stoneMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.65, metalness: 0.2 });
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.7,
      roughness: 0.2,
      metalness: 0.5
    });

    const step1 = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.24, 1.6), stoneMat);
    step1.position.y = 0.12;
    const step2 = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.34, 1.15), stoneMat);
    step2.position.y = 0.41;

    const pillarPositions = [[-0.45, -0.45], [0.45, -0.45], [-0.45, 0.45], [0.45, 0.45]];
    pillarPositions.forEach(([px, pz]) => {
      const p = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.9, 0.16), stoneMat);
      p.position.set(px, 0.9, pz);
      g.add(p);
    });

    const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.36, 0), coreMat);
    core.position.y = 1.48;

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.55, 0.04, 8, 24),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.25, metalness: 0.8 })
    );
    ring.position.y = 1.48;
    ring.rotation.x = Math.PI / 2.6;

    // Crown ring shown exclusively on completed missions
    const crownMat = new THREE.MeshStandardMaterial({
      color: 0xfde68a,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.55,
      roughness: 0.2,
      metalness: 0.8
    });
    const crownRing = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.055, 8, 24), crownMat);
    crownRing.position.y = 2.28;
    crownRing.rotation.x = Math.PI / 2;
    crownRing.visible = false;

    // Lock cage + voxel padlock shown exclusively on locked beacons
    const lockGroup = new THREE.Group();
    const lockBarMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.45, metalness: 0.85 });
    const barGeo = new THREE.BoxGeometry(0.055, 0.96, 0.055);
    const barAngles = [0, Math.PI / 2, Math.PI, Math.PI * 1.5];
    barAngles.forEach((a) => {
      const bar = new THREE.Mesh(barGeo, lockBarMat);
      bar.position.set(Math.cos(a) * 0.46, 1.48, Math.sin(a) * 0.46);
      lockGroup.add(bar);
    });
    const padlockBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.26, 0.24, 0.14),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.35, metalness: 0.8 })
    );
    padlockBody.position.set(0, 2.08, 0);
    const padlockShackle = new THREE.Mesh(
      new THREE.TorusGeometry(0.08, 0.025, 6, 12, Math.PI),
      lockBarMat
    );
    padlockShackle.position.set(0, 2.2, 0);
    lockGroup.add(padlockBody, padlockShackle);
    lockGroup.visible = false;

    const beamMat = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.14,
      depthWrite: false
    });
    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.26, 6.2, 12),
      beamMat
    );
    beam.position.y = 4.4;

    const groundRingGeo = new THREE.RingGeometry(0.95, 1.12, 28);
    groundRingGeo.rotateX(-Math.PI / 2);
    const groundRingMat = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.65,
      depthWrite: false
    });
    const groundRing = new THREE.Mesh(groundRingGeo, groundRingMat);
    groundRing.position.y = 0.03;

    this.geometries.push(groundRingGeo, barGeo);
    this.materials.push(stoneMat, coreMat, crownMat, lockBarMat, beamMat, groundRingMat);

    const hitbox = new THREE.Mesh(
      new THREE.BoxGeometry(1.8, 2.8, 1.8),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hitbox.position.y = 1.3;

    g.add(step1, step2, core, ring, crownRing, lockGroup, beam, groundRing, hitbox);
    g.traverse((c) => { if (c.isMesh && c !== hitbox && c !== beam && c !== groundRing) { c.castShadow = true; c.receiveShadow = true; } });
    this.worldGroup.add(g);

    const entry = {
      id,
      kind: 'beacon',
      mission,
      label: `Baliza: ${mission.title}`,
      solved,
      status: solved ? 'solved' : 'active',
      lockReason: '',
      pos: new THREE.Vector3(x, y + 0.5, z),
      group: g,
      core,
      coreMat,
      beam,
      beamMat,
      animPart: core,
      ring,
      crownRing,
      lockGroup,
      groundRing,
      groundRingMat,
      hitbox
    };
    this.applyBeaconVisual(entry, solved ? 'solved' : 'active');
    hitbox.userData.interactable = entry;
    this.interactables.push(entry);
    this.propColliders.push({
      minX: x - 0.65,
      maxX: x + 0.65,
      minY: y - 0.5,
      maxY: y + 1.6,
      minZ: z - 0.65,
      maxZ: z + 0.65
    });
    this.refreshRaycastTargets();
  }

  getBeaconStatusInfo(mission, worldState = this.worldState) {
    const missions = worldState.missions || {};
    const tools = worldState.tools || {};
    const isEnabled = worldState.isMissionEnabled ? worldState.isMissionEnabled(mission.id) : true;

    if (missions[mission.id]?.completed) {
      return { status: 'solved', lockReason: '' };
    }
    if (!isEnabled) {
      return { status: 'locked', lockReason: 'Bloqueada por docente' };
    }
    if (mission.requiredTool && !tools[mission.requiredTool]) {
      const toolName = this.worldData?.toolCatalog?.[mission.requiredTool]?.name || 'herramienta';
      return { status: 'locked', lockReason: `Fabricar ${toolName}` };
    }
    if (mission.requiresVoxelBuild) {
      const bp = this.getBlueprintProgress();
      if (bp.total > 0 && bp.filled < bp.total) {
        return { status: 'locked', lockReason: `Completar puente (${bp.filled}/${bp.total})` };
      }
    }
    return { status: 'active', lockReason: '' };
  }

  applyBeaconVisual(entry, status, lockReason = '') {
    entry.status = status;
    entry.solved = status === 'solved';
    entry.lockReason = lockReason;

    if (status === 'solved') {
      entry.coreMat.color.setHex(0x10b981);
      entry.coreMat.emissive.setHex(0x10b981);
      entry.coreMat.emissiveIntensity = 0.85;
      entry.beamMat.color.setHex(0x10b981);
      entry.beamMat.opacity = 0.25;
      entry.beam.scale.set(1, 1.25, 1);
      entry.beam.position.y = 5.1;
      entry.groundRingMat.color.setHex(0x10b981);
      entry.groundRingMat.opacity = 0.72;
      entry.crownRing.visible = true;
      entry.lockGroup.visible = false;
      entry.ring.visible = true;
      entry.label = `Completada: ${entry.mission.title}`;
    } else if (status === 'locked') {
      entry.coreMat.color.setHex(0x64748b);
      entry.coreMat.emissive.setHex(0x334155);
      entry.coreMat.emissiveIntensity = 0.22;
      entry.beamMat.color.setHex(0x64748b);
      entry.beamMat.opacity = 0.05;
      entry.beam.scale.set(0.65, 0.35, 0.65);
      entry.beam.position.y = 2.4;
      entry.groundRingMat.color.setHex(0x64748b);
      entry.groundRingMat.opacity = 0.38;
      entry.crownRing.visible = false;
      entry.lockGroup.visible = true;
      entry.ring.visible = false;
      entry.label = `Bloqueada: ${entry.mission.title}${lockReason ? ` (${lockReason})` : ''}`;
    } else {
      entry.coreMat.color.setHex(0xf59e0b);
      entry.coreMat.emissive.setHex(0xf59e0b);
      entry.coreMat.emissiveIntensity = 0.8;
      entry.beamMat.color.setHex(0xf59e0b);
      entry.beamMat.opacity = 0.16;
      entry.beam.scale.set(1, 1, 1);
      entry.beam.position.y = 4.4;
      entry.groundRingMat.color.setHex(0xf59e0b);
      entry.groundRingMat.opacity = 0.68;
      entry.crownRing.visible = false;
      entry.lockGroup.visible = false;
      entry.ring.visible = true;
      entry.label = `Baliza activa: ${entry.mission.title}`;
    }
  }

  syncProgress(worldState = {}) {
    this.worldState = {
      missions: worldState.missions || this.worldState.missions || {},
      tools: worldState.tools || this.worldState.tools || {},
      inventory: worldState.inventory || this.worldState.inventory || {},
      isMissionEnabled: typeof worldState.missionEnabledFn === 'function'
        ? worldState.missionEnabledFn
        : (typeof worldState.isMissionEnabled === 'function'
          ? worldState.isMissionEnabled
          : this.worldState.isMissionEnabled || (() => true))
    };

    this.applyWorkbenchVisual(this.worldState.tools);

    for (const item of this.interactables) {
      if (item.kind === 'chest') {
        const solved = Boolean(this.worldState.missions[item.missionId]?.completed);
        const collected = item.collected || solved || (this.worldState.inventory[item.itemId] || 0) > 0;
        this.applyChestVisual(item, collected);
      } else if (item.kind === 'beacon') {
        const info = this.getBeaconStatusInfo(item.mission, this.worldState);
        this.applyBeaconVisual(item, info.status, info.lockReason);
      }
    }

    if (this.nearestTarget) {
      this.callbacks.onNearestChange?.(this.nearestTarget);
    }
  }

  getWorldOverview() {
    const toolsList = Object.values(this.worldData?.toolCatalog || {}).map((t) => ({
      id: t.id,
      name: t.name,
      owned: Boolean(this.worldState.tools?.[t.id])
    }));
    const chests = this.interactables
      .filter((i) => i.kind === 'chest')
      .map((i) => ({
        id: i.id,
        label: i.rawLabel,
        x: i.pos.x,
        z: i.pos.z,
        status: i.status
      }));
    const beacons = this.interactables
      .filter((i) => i.kind === 'beacon')
      .map((i) => ({
        id: i.mission.id,
        title: i.mission.title,
        x: i.pos.x,
        z: i.pos.z,
        status: i.status,
        lockReason: i.lockReason || ''
      }));
    return {
      worldHalf: WORLD_HALF,
      player: { x: this.player.pos.x, z: this.player.pos.z, yaw: this.player.yaw },
      workbench: this.workbenchEntry ? { x: this.workbenchEntry.pos.x, z: this.workbenchEntry.pos.z } : { x: 0, z: 1 },
      tools: toolsList,
      chests,
      beacons
    };
  }

  markBeaconSolved(missionId) {
    this.worldState.missions[missionId] = { ...(this.worldState.missions[missionId] || {}), completed: true };
    const item = this.interactables.find((i) => i.kind === 'beacon' && i.mission.id === missionId);
    if (item) {
      this.applyBeaconVisual(item, 'solved', '');
    }
    if (this.nearestTarget) {
      this.callbacks.onNearestChange?.(this.nearestTarget);
    }
  }

  createBridgeBlueprint(missionId, alreadySolved) {
    const slotCoords = [
      { x: -12, y: 2, z: 2 }, { x: -11, y: 2, z: 2 }, { x: -10, y: 2, z: 2 },
      { x: -9, y: 2, z: 2 }, { x: -8, y: 2, z: 2 }, { x: -10, y: 2, z: 3 }
    ];
    const ghostGeo = new THREE.BoxGeometry(0.96, 0.96, 0.96);
    this.geometries.push(ghostGeo);

    slotCoords.forEach((c) => {
      if (alreadySolved) {
        this.blocks.set(this.keyOf(c.x, c.y, c.z), { x: c.x, y: c.y, z: c.z, type: 'built', userPlaced: true });
        return;
      }
      const mat = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.38,
        wireframe: false
      });
      this.materials.push(mat);
      const mesh = new THREE.Mesh(ghostGeo, mat);
      mesh.position.set(c.x, c.y, c.z);

      const edges = new THREE.LineSegments(
        new THREE.EdgesGeometry(ghostGeo),
        new THREE.LineBasicMaterial({ color: 0x0ea5e9 })
      );
      mesh.add(edges);
      this.worldGroup.add(mesh);

      const slot = { x: c.x, y: c.y, z: c.z, mesh, filled: false, missionId };
      mesh.userData.blueprintSlot = slot;
      this.blueprintSlots.push(slot);
    });

    if (alreadySolved) {
      this.rebuildTerrainInstances();
    } else {
      this.refreshRaycastTargets();
    }
  }

  getBlueprintProgress() {
    if (this.blueprintSlots.length === 0) return { filled: 0, total: 0 };
    const filled = this.blueprintSlots.filter((s) => s.filled).length;
    return { filled, total: this.blueprintSlots.length };
  }

  fillBlueprintSlot(slot) {
    if (slot.filled) return;
    slot.filled = true;
    this.worldGroup.remove(slot.mesh);
    this.blocks.set(this.keyOf(slot.x, slot.y, slot.z), {
      x: slot.x,
      y: slot.y,
      z: slot.z,
      type: 'built',
      userPlaced: true
    });
    this.rebuildTerrainInstances();
    soundEngine.playPlace();
    this.callbacks.onBlueprintUpdate?.(this.getBlueprintProgress());
  }

  handleWorldClick(clientX, clientY, isRightClick = false) {
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;

    this.raycaster.setFromCamera(this.pointer, this.camera);
    const hits = this.raycaster.intersectObjects(this.raycastTargets, false);
    if (hits.length === 0) return;

    const hit = hits[0];
    if (hit.distance > 18) return;

    const obj = hit.object;

    // 1. Clicked on landmark (chest, workbench, beacon)
    if (obj.userData.interactable && !isRightClick) {
      this.triggerInteractable(obj.userData.interactable);
      return;
    }

    // 2. Clicked on blueprint ghost slot
    if (obj.userData.blueprintSlot) {
      this.fillBlueprintSlot(obj.userData.blueprintSlot);
      return;
    }

    // 3. Clicked on voxel block (mine or build)
    if (obj.isInstancedMesh && hit.instanceId !== undefined) {
      const list = obj.userData.instances;
      const b = list?.[hit.instanceId];
      if (!b) return;

      const mode = isRightClick ? 'build' : this.actionMode;
      if (mode === 'mine') {
        if (b.y <= 0 || b.type === 'water') return;
        this.blocks.delete(this.keyOf(b.x, b.y, b.z));
        this.rebuildTerrainInstances();
        soundEngine.playMine();
        this.callbacks.onBlockMined?.(b.type);
      } else if (mode === 'build') {
        const normal = hit.face?.normal;
        if (!normal) return;
        const nx = b.x + Math.round(normal.x);
        const ny = b.y + Math.round(normal.y);
        const nz = b.z + Math.round(normal.z);
        if (Math.abs(nx) >= WORLD_HALF || Math.abs(nz) >= WORLD_HALF || ny > MAX_TERRAIN_HEIGHT + 4) return;
        // Check if a blueprint slot is at (nx, ny, nz)
        const slot = this.blueprintSlots.find((s) => !s.filled && s.x === nx && s.y === ny && s.z === nz);
        if (slot) {
          this.fillBlueprintSlot(slot);
          return;
        }
        if (!this.getBlock(nx, ny, nz)) {
          // Prevent placing a solid block directly inside the player's body
          const overlapsPlayer =
            this.player.pos.x + PLAYER_RADIUS > nx - 0.5 &&
            this.player.pos.x - PLAYER_RADIUS < nx + 0.5 &&
            this.player.pos.y + PLAYER_HEIGHT > ny - 0.5 &&
            this.player.pos.y + 0.05 < ny + 0.5 &&
            this.player.pos.z + PLAYER_RADIUS > nz - 0.5 &&
            this.player.pos.z - PLAYER_RADIUS < nz + 0.5;
          if (overlapsPlayer) return;

          this.blocks.set(this.keyOf(nx, ny, nz), {
            x: nx,
            y: ny,
            z: nz,
            type: this.selectedBuildType || 'stone',
            userPlaced: true
          });
          this.rebuildTerrainInstances();
          soundEngine.playPlace();
          this.callbacks.onBlockPlaced?.(this.selectedBuildType);
        }
      }
    }
  }

  triggerInteractable(entry) {
    if (entry.kind === 'chest') {
      if (!entry.collected) {
        this.applyChestVisual(entry, true);
        soundEngine.playPickup();
        this.callbacks.onNearestChange?.(entry);
      }
      this.callbacks.onChestInteract?.(entry);
    } else if (entry.kind === 'workbench') {
      soundEngine.playHint();
      this.callbacks.onWorkbenchInteract?.();
    } else if (entry.kind === 'beacon') {
      soundEngine.playHint();
      this.callbacks.onBeaconInteract?.(entry.mission);
    }
  }

  interactNearest() {
    if (this.nearestTarget) {
      this.triggerInteractable(this.nearestTarget);
      return true;
    }
    // Also fill nearest blueprint slot if in range
    const slot = this.blueprintSlots.find(
      (s) => !s.filled && Math.hypot(s.x - this.player.pos.x, s.z - this.player.pos.z) < 3.5
    );
    if (slot) {
      this.fillBlueprintSlot(slot);
      return true;
    }
    return false;
  }

  bindEvents() {
    const dom = this.renderer.domElement;

    this._onKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
      this.keys[e.code] = true;
      if (e.code === 'KeyE') {
        this.interactNearest();
      } else if (e.code === 'Space') {
        if (this.player.onGround) {
          this.player.vel.y = 7.4;
          this.player.onGround = false;
        }
      }
    };
    this._onKeyUp = (e) => {
      this.keys[e.code] = false;
    };

    this._onPointerDown = (e) => {
      this.isDragging = true;
      this.dragMoved = false;
      this.dragStart.x = e.clientX;
      this.dragStart.y = e.clientY;
    };

    this._onPointerMove = (e) => {
      if (!this.isDragging) return;
      const dx = e.clientX - this.dragStart.x;
      const dy = e.clientY - this.dragStart.y;
      if (Math.hypot(dx, dy) > 4) this.dragMoved = true;
      this.camYaw -= dx * 0.0065;
      this.camPitch = THREE.MathUtils.clamp(this.camPitch + dy * 0.005, 0.08, 1.18);
      this.dragStart.x = e.clientX;
      this.dragStart.y = e.clientY;
    };

    this._onPointerUp = (e) => {
      const wasClick = this.isDragging && !this.dragMoved;
      this.isDragging = false;
      if (wasClick) {
        this.handleWorldClick(e.clientX, e.clientY, e.button === 2);
      }
    };

    this._onContextMenu = (e) => {
      e.preventDefault();
      this.handleWorldClick(e.clientX, e.clientY, true);
    };

    this._onWheel = (e) => {
      if (this.cameraMode === 'third') {
        this.camDist = THREE.MathUtils.clamp(this.camDist + e.deltaY * 0.008, 5.5, 18);
      }
    };

    this._onResize = () => {
      if (!this.mountEl || this.disposed) return;
      const w = this.mountEl.clientWidth || window.innerWidth;
      const h = this.mountEl.clientHeight || window.innerHeight;
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
    };

    this._onContextLost = (e) => {
      e.preventDefault();
      this.callbacks.onContextLost?.();
    };

    window.addEventListener('keydown', this._onKeyDown);
    window.addEventListener('keyup', this._onKeyUp);
    window.addEventListener('resize', this._onResize);
    dom.addEventListener('pointerdown', this._onPointerDown);
    window.addEventListener('pointermove', this._onPointerMove);
    window.addEventListener('pointerup', this._onPointerUp);
    dom.addEventListener('contextmenu', this._onContextMenu);
    dom.addEventListener('wheel', this._onWheel, { passive: true });
    dom.addEventListener('webglcontextlost', this._onContextLost);
  }

  isSolidAt(wx, wy, wz) {
    const bx = Math.round(wx);
    const by = Math.round(wy);
    const bz = Math.round(wz);
    const b = this.getBlock(bx, by, bz);
    return Boolean(b && b.type !== 'water');
  }

  hitsPropAt(px, py, pz, radius = PLAYER_RADIUS, height = PLAYER_HEIGHT) {
    const pMinX = px - radius;
    const pMaxX = px + radius;
    const pMinY = py + 0.05;
    const pMaxY = py + height;
    const pMinZ = pz - radius;
    const pMaxZ = pz + radius;

    for (let i = 0; i < this.propColliders.length; i++) {
      const c = this.propColliders[i];
      if (
        pMaxX > c.minX && pMinX < c.maxX &&
        pMaxY > c.minY && pMinY < c.maxY &&
        pMaxZ > c.minZ && pMinZ < c.maxZ
      ) {
        return true;
      }
    }
    return false;
  }

  collidesAt(px, py, pz, radius = PLAYER_RADIUS, height = PLAYER_HEIGHT) {
    if (this.hitsPropAt(px, py, pz, radius, height)) return true;

    const pMinX = px - radius;
    const pMaxX = px + radius;
    const pMinY = py + 0.05;
    const pMaxY = py + height;
    const pMinZ = pz - radius;
    const pMaxZ = pz + radius;

    const minBx = Math.floor(pMinX + 0.5);
    const maxBx = Math.floor(pMaxX + 0.5);
    const minBy = Math.floor(pMinY + 0.5);
    const maxBy = Math.floor(pMaxY + 0.5);
    const minBz = Math.floor(pMinZ + 0.5);
    const maxBz = Math.floor(pMaxZ + 0.5);

    for (let bx = minBx; bx <= maxBx; bx++) {
      for (let by = minBy; by <= maxBy; by++) {
        for (let bz = minBz; bz <= maxBz; bz++) {
          const b = this.getBlock(bx, by, bz);
          if (!b || b.type === 'water') continue;
          if (
            pMaxX > bx - 0.5 && pMinX < bx + 0.5 &&
            pMaxY > by - 0.5 && pMinY < by + 0.5 &&
            pMaxZ > bz - 0.5 && pMinZ < bz + 0.5
          ) {
            return true;
          }
        }
      }
    }
    return false;
  }

  getFootprintGroundTop(px, py, pz, radius = PLAYER_RADIUS) {
    const pMinX = px - radius;
    const pMaxX = px + radius;
    const pMinZ = pz - radius;
    const pMaxZ = pz + radius;
    const minBx = Math.floor(pMinX + 0.5);
    const maxBx = Math.floor(pMaxX + 0.5);
    const minBz = Math.floor(pMinZ + 0.5);
    const maxBz = Math.floor(pMaxZ + 0.5);
    const maxSearchY = Math.min(MAX_TERRAIN_HEIGHT + 4, Math.floor(py + 0.12));

    let bestTop = 0.5;
    for (let bx = minBx; bx <= maxBx; bx++) {
      for (let bz = minBz; bz <= maxBz; bz++) {
        for (let by = maxSearchY; by >= 0; by--) {
          const b = this.getBlock(bx, by, bz);
          if (b && b.type !== 'water') {
            const top = by + 0.5;
            if (top <= py + 0.12 && top > bestTop) {
              bestTop = top;
            }
            break;
          }
        }
      }
    }

    for (let i = 0; i < this.propColliders.length; i++) {
      const c = this.propColliders[i];
      if (
        pMaxX > c.minX && pMinX < c.maxX &&
        pMaxZ > c.minZ && pMinZ < c.maxZ &&
        c.maxY <= py + 0.12 && c.maxY > bestTop
      ) {
        bestTop = c.maxY;
      }
    }

    return bestTop;
  }

  updatePlayerTransform(dt) {
    // Camera keyboard rotate (Q/E or left/right optional)
    if (this.keys['KeyQ']) this.camYaw += dt * 1.9;
    if (this.keys['KeyR']) this.camYaw -= dt * 1.9;

    const moveFwd = (this.keys['KeyW'] || this.keys['ArrowUp'] ? 1 : 0) - (this.keys['KeyS'] || this.keys['ArrowDown'] ? 1 : 0);
    const moveSide = (this.keys['KeyD'] || this.keys['ArrowRight'] ? 1 : 0) - (this.keys['KeyA'] || this.keys['ArrowLeft'] ? 1 : 0);

    _v1.set(-Math.sin(this.camYaw), 0, -Math.cos(this.camYaw)).normalize();
    _v2.set(Math.cos(this.camYaw), 0, -Math.sin(this.camYaw)).normalize();
    _v3.set(0, 0, 0).addScaledVector(_v1, moveFwd).addScaledVector(_v2, moveSide);

    const isMoving = _v3.lengthSq() > 0.01;
    const speed = 5.6;

    if (isMoving) {
      _v3.normalize();
      const targetYaw = Math.atan2(_v3.x, _v3.z);
      let diff = targetYaw - this.player.yaw;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      this.player.yaw += diff * Math.min(1, dt * 12);
    }

    // Horizontal move with axis-separated AABB collision and 1-block terrain step-up
    const nextX = THREE.MathUtils.clamp(this.player.pos.x + _v3.x * speed * dt, -WORLD_HALF + 2.5, WORLD_HALF - 2.5);
    const nextZ = THREE.MathUtils.clamp(this.player.pos.z + _v3.z * speed * dt, -WORLD_HALF + 2.5, WORLD_HALF - 2.5);

    const tryMove = (candX, candZ) => {
      const curY = this.player.pos.y;
      if (!this.collidesAt(candX, curY, candZ)) {
        this.player.pos.x = candX;
        this.player.pos.z = candZ;
        return;
      }
      if (this.player.onGround && !this.hitsPropAt(candX, curY, candZ)) {
        const stepY = Math.floor(curY) + 1.5;
        if (stepY - curY > 0.02 && stepY - curY <= 1.05 && !this.collidesAt(candX, stepY, candZ)) {
          this.player.pos.x = candX;
          this.player.pos.z = candZ;
          this.player.pos.y = stepY;
        }
      }
    };

    tryMove(nextX, this.player.pos.z);
    tryMove(this.player.pos.x, nextZ);

    // Gravity & vertical AABB collision (prevents head clipping and roof snapping)
    this.player.vel.y -= 20 * dt;
    const dy = this.player.vel.y * dt;
    const nextY = this.player.pos.y + dy;

    if (dy > 0) {
      if (this.collidesAt(this.player.pos.x, nextY, this.player.pos.z)) {
        this.player.vel.y = 0;
      } else {
        this.player.pos.y = nextY;
      }
      this.player.onGround = false;
    } else {
      const groundTop = this.getFootprintGroundTop(this.player.pos.x, this.player.pos.y, this.player.pos.z);
      if (nextY <= groundTop) {
        this.player.pos.y = groundTop;
        this.player.vel.y = 0;
        this.player.onGround = true;
      } else {
        this.player.pos.y = nextY;
        this.player.onGround = false;
      }
    }

    // Avatar animation
    this.player.group.position.copy(this.player.pos);
    this.player.group.rotation.y = this.player.yaw;

    if (isMoving && this.player.onGround) {
      this.player.walkPhase += dt * 11;
      const swing = Math.sin(this.player.walkPhase) * 0.52;
      this.player.parts.legL.rotation.x = swing;
      this.player.parts.legR.rotation.x = -swing;
      this.player.parts.armL.rotation.x = -swing * 0.8;
      this.player.parts.armR.rotation.x = swing * 0.8;

      this.player.stepTimer += dt;
      if (this.player.stepTimer > 0.36) {
        this.player.stepTimer = 0;
        soundEngine.playStep();
      }
    } else {
      this.player.parts.legL.rotation.x = THREE.MathUtils.damp(this.player.parts.legL.rotation.x, 0, 10, dt);
      this.player.parts.legR.rotation.x = THREE.MathUtils.damp(this.player.parts.legR.rotation.x, 0, 10, dt);
      this.player.parts.armL.rotation.x = THREE.MathUtils.damp(this.player.parts.armL.rotation.x, 0, 10, dt);
      this.player.parts.armR.rotation.x = THREE.MathUtils.damp(this.player.parts.armR.rotation.x, 0, 10, dt);
    }

    // Smooth camera follow
    if (this.cameraMode === 'first') {
      _camGoal.set(this.player.pos.x, this.player.pos.y + 1.55, this.player.pos.z);
      _lookGoal.set(
        this.player.pos.x - Math.sin(this.camYaw) * 6,
        this.player.pos.y + 1.55 - Math.sin(this.camPitch - 0.35) * 4,
        this.player.pos.z - Math.cos(this.camYaw) * 6
      );
      this.camera.position.copy(_camGoal);
      this.camera.lookAt(_lookGoal);
    } else {
      const horiz = Math.cos(this.camPitch) * this.camDist;
      const vert = Math.sin(this.camPitch) * this.camDist + 1.8;
      _camGoal.set(
        this.player.pos.x + Math.sin(this.camYaw) * horiz,
        this.player.pos.y + vert,
        this.player.pos.z + Math.cos(this.camYaw) * horiz
      );
      _lookGoal.set(this.player.pos.x, this.player.pos.y + 1.2, this.player.pos.z);

      this.camCurrentPos.x = THREE.MathUtils.damp(this.camCurrentPos.x, _camGoal.x, 8, dt);
      this.camCurrentPos.y = THREE.MathUtils.damp(this.camCurrentPos.y, _camGoal.y, 8, dt);
      this.camCurrentPos.z = THREE.MathUtils.damp(this.camCurrentPos.z, _camGoal.z, 8, dt);

      this.camCurrentLook.x = THREE.MathUtils.damp(this.camCurrentLook.x, _lookGoal.x, 10, dt);
      this.camCurrentLook.y = THREE.MathUtils.damp(this.camCurrentLook.y, _lookGoal.y, 10, dt);
      this.camCurrentLook.z = THREE.MathUtils.damp(this.camCurrentLook.z, _lookGoal.z, 10, dt);

      this.camera.position.copy(this.camCurrentPos);
      this.camera.lookAt(this.camCurrentLook);
    }
  }

  updateInteractables(elapsed, dt) {
    let closest = null;
    let minDist = 3.4;

    for (const item of this.interactables) {
      if (item.animPart && item.animPart.visible) {
        const spinSpeed = item.status === 'locked' ? 0.35 : 1.45;
        item.animPart.rotation.y += dt * spinSpeed;
        if (item.status !== 'locked') {
          item.animPart.position.y += Math.sin(elapsed * 2.4 + item.pos.x) * 0.0022;
        }
      }
      if (item.kind === 'workbench' && item.toolDisplays) {
        for (let i = 0; i < item.toolDisplays.length; i++) {
          const disp = item.toolDisplays[i];
          disp.mesh.rotation.y += dt * (disp.mat.wireframe ? 0.45 : 1.7);
          disp.mesh.position.y = disp.baseY + Math.sin(elapsed * 2.2 + disp.phase) * 0.06;
        }
      }
      if (item.ring && item.ring.visible) {
        item.ring.rotation.z += dt * (item.status === 'solved' ? 1.2 : 0.85);
      }
      if (item.crownRing && item.crownRing.visible) {
        item.crownRing.position.y = 2.28 + Math.sin(elapsed * 2.6 + item.pos.z) * 0.06;
      }
      if (item.shimmer && item.shimmer.visible) {
        item.shimmer.material.opacity = 0.11 + Math.sin(elapsed * 2.8 + item.pos.x) * 0.05;
      }
      if (item.beam && item.status === 'active') {
        item.beamMat.opacity = 0.13 + Math.sin(elapsed * 2.2 + item.pos.z) * 0.04;
      }
      const dist = Math.hypot(item.pos.x - this.player.pos.x, item.pos.z - this.player.pos.z);
      if (dist < minDist) {
        minDist = dist;
        closest = item;
      }
    }

    if (closest !== this.nearestTarget) {
      this.nearestTarget = closest;
      this.callbacks.onNearestChange?.(closest);
    }

    if (closest) {
      this.selectionRing.visible = true;
      this.selectionRing.position.set(closest.pos.x, closest.pos.y - 0.45, closest.pos.z);
      this.selectionRing.rotation.y = elapsed * 1.5;
      const ringColor = closest.status === 'solved' || closest.status === 'collected'
        ? 0x10b981
        : closest.status === 'locked'
          ? 0x64748b
          : closest.kind === 'workbench'
            ? 0x38bdf8
            : 0xfbbf24;
      this.selectionRing.material.color.setHex(ringColor);
    } else {
      this.selectionRing.visible = false;
    }
  }

  start() {
    this.clock.start();
    const afterDraw = (cb) => {
      const gl = this.renderer.getContext();
      if (!gl || !gl.fenceSync) {
        this.frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (this.disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          this.frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          this.frameId = window.setTimeout(cb, 80);
        }
      };
      this.frameId = window.setTimeout(poll, 5);
    };

    const tick = () => {
      if (this.disposed) return;
      const dt = Math.min(this.clock.getDelta(), 0.05);
      const elapsed = this.clock.getElapsedTime();

      this.updatePlayerTransform(dt);
      this.updateInteractables(elapsed, dt);
      this.renderer.render(this.scene, this.camera);

      if (this.isSoftwareGl) {
        afterDraw(tick);
      } else {
        this.frameId = requestAnimationFrame(tick);
      }
    };

    tick();
  }

  dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.frameId);
    clearTimeout(this.frameId);
    window.removeEventListener('keydown', this._onKeyDown);
    window.removeEventListener('keyup', this._onKeyUp);
    window.removeEventListener('resize', this._onResize);
    window.removeEventListener('pointermove', this._onPointerMove);
    window.removeEventListener('pointerup', this._onPointerUp);
    const dom = this.renderer?.domElement;
    if (dom) {
      dom.removeEventListener('pointerdown', this._onPointerDown);
      dom.removeEventListener('contextmenu', this._onContextMenu);
      dom.removeEventListener('wheel', this._onWheel);
      dom.removeEventListener('webglcontextlost', this._onContextLost);
    }
    this.clearWorld();
    this.renderer?.dispose();
  }
}
