/**
 * ICEICRAFT - Instructivo básico y sencillo para estudiantes y docentes
 */

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export class UserGuideModal {
  constructor(modalRoot) {
    this.root = modalRoot;
    this.activeTab = 'student';
  }

  open(defaultTab = 'student') {
    this.activeTab = defaultTab;
    this.render();
  }

  close() {
    this.root.classList.add('hidden');
    this.root.innerHTML = '';
  }

  render() {
    const tabs = [
      { id: 'student', label: 'Para Estudiantes' },
      { id: 'controls', label: 'Controles Chromebook' },
      { id: 'teacher', label: 'Para Docentes' }
    ];

    this.root.innerHTML = `
      <div class="modal-backdrop" data-close-guide="1"></div>
      <div class="modal-dialog modal-lg" role="dialog" aria-modal="true" aria-labelledby="guide-title">
        <div class="modal-header">
          <div>
            <div class="meta-line">Ayuda rápida · ICEICRAFT 1.º a 7.º Grado</div>
            <h2 id="guide-title" class="modal-title">Instructivo básico de uso</h2>
          </div>
          <button type="button" class="btn btn-ghost" data-close-guide="1">Cerrar</button>
        </div>

        <div class="modal-body">
          <div class="segmented-control" role="tablist" aria-label="Secciones del instructivo">
            ${tabs.map((t) => `
              <button type="button" class="seg-btn ${this.activeTab === t.id ? 'is-active' : ''}" data-guide-tab="${t.id}">
                ${escapeHtml(t.label)}
              </button>
            `).join('')}
          </div>

          ${this.renderTabContent()}
        </div>

        <div class="modal-footer">
          <button type="button" class="btn btn-primary" data-close-guide="1">Entendido</button>
        </div>
      </div>
    `;

    this.root.classList.remove('hidden');

    this.root.querySelectorAll('[data-close-guide]').forEach((el) => {
      el.addEventListener('click', () => this.close());
    });

    this.root.querySelectorAll('[data-guide-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.activeTab = btn.getAttribute('data-guide-tab');
        this.render();
      });
    });
  }

  renderTabContent() {
    if (this.activeTab === 'student') {
      return `
        <div class="guide-steps">
          <div class="callout-box">
            <div class="callout-title">1. Elige tu grado e ingresa con tu código escolar</div>
            <p class="lead-note">Selecciona tu grado (de <strong>1.º Grado</strong> a <strong>7.º Grado</strong>), toca tu código (por ejemplo <code>EST-1A-01</code>, <code>EST-2A-01</code>, <code>EST-3A-01</code>, ..., <code>EST-7A-01</code>) y tu PIN de 4 dígitos. También puedes cambiar de grado o materia desde los selectores arriba a la izquierda.</p>
          </div>
          <div class="callout-box">
            <div class="callout-title">2. Explora el mundo 3D y busca cofres</div>
            <p class="lead-note">Camina por el escenario para encontrar los <strong>cofres dorados</strong>. Al abrirlos consigues materiales y pistas clave para resolver los enigmas.</p>
          </div>
          <div class="callout-box">
            <div class="callout-title">3. Fabrica tu herramienta en la Mesa de Crafteo</div>
            <p class="lead-note">Acércate a la <strong>Mesa de Crafteo</strong> (en el centro del mapa o desde el botón superior) y combina los materiales reunidos para crear la herramienta del área.</p>
          </div>
          <div class="callout-box">
            <div class="callout-title">4. Resuelve las 10 balizas de cada materia</div>
            <p class="lead-note">Con tu herramienta lista, acércate a cualquier <strong>baliza luminosa</strong> (o abre el menú <em>Misiones</em>). Si te equivocas no pierdes puntos: puedes pedir pistas y reintentar cuantas veces necesites.</p>
          </div>
        </div>
      `;
    }

    if (this.activeTab === 'controls') {
      return `
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Acción</th>
                <th>Teclado / Trackpad en Chromebook</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Mover personaje</strong></td>
                <td>Teclas <code>W</code> <code>A</code> <code>S</code> <code>D</code> o Flechas de dirección</td>
              </tr>
              <tr>
                <td><strong>Saltar obstáculos</strong></td>
                <td>Barra espaciadora (<code>Espacio</code>)</td>
              </tr>
              <tr>
                <td><strong>Girar la cámara</strong></td>
                <td>Mantén presionado el clic y arrastra sobre la pantalla (o teclas <code>Q</code> / <code>R</code>)</td>
              </tr>
              <tr>
                <td><strong>Abrir cofre, mesa o baliza</strong></td>
                <td>Haz clic sobre el objeto o acércate y presiona <code>E</code></td>
              </tr>
              <tr>
                <td><strong>Picar o construir bloques</strong></td>
                <td>Cambia de modo con <code>1</code> Explorar · <code>2</code> Picar · <code>3</code> Construir y haz clic en los bloques</td>
              </tr>
              <tr>
                <td><strong>Cambiar cámara / ocultar barra</strong></td>
                <td><code>F</code> alterna 3ª/1ª persona · <code>H</code> oculta o muestra la barra inferior</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="muted-note">Consejo: Si la Chromebook tiene poca batería o gráficos integrados, mantén activado el botón <strong>Modo Chromebook</strong> en la barra inferior.</p>
      `;
    }

    return `
      <div class="guide-steps">
        <div class="callout-box">
          <div class="callout-title">1. Acceso al Panel de Control Docente</div>
          <p class="lead-note">En la pantalla de inicio, elige la pestaña <strong>Docente</strong> e ingresa tu PIN (por defecto inicial: <code>2026</code>). Puedes cambiarlo luego en la pestaña <em>Estudiantes</em>.</p>
        </div>
        <div class="callout-box">
          <div class="callout-title">2. Gestión de estudiantes, misiones y consignas</div>
          <p class="lead-note">Crea cuentas solo con código escolar, alias corto y PIN numérico. En <strong>Matriz Curricular</strong> puedes habilitar o bloquear misiones, editar consignas visualmente sin tocar código y descargar informes en CSV.</p>
        </div>
        <div class="callout-box">
          <div class="callout-title">3. Consignas y progreso en Google Sheets (.gs)</div>
          <p class="lead-note">Copia <code>/gas/Code.gs</code> en <em>Extensiones → Apps Script</em> dentro de un Google Sheet, publícalo como Aplicación Web (acceso: Cualquier usuario) y pega la URL en <strong>Google Sheets (.gs)</strong>. Desde allí puedes poblar pestañas separadas por grado y área (ej. <code>1ro - Lengua</code>, <code>3ro - Ambiente, Cultura y Tecnología</code>, <code>4to - Matemática</code>) para modificar consignas directo en la hoja.</p>
        </div>
        <div class="callout-box">
          <div class="callout-title">4. Enlace automático para Chromebooks</div>
          <p class="lead-note">Una vez guardada la URL, el panel genera un enlace con <code>?api=...</code>. Compártelo en Google Classroom para que todas las Chromebooks guarden su progreso en la misma planilla.</p>
        </div>
      </div>
    `;
  }
}
