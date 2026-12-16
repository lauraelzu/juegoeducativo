# Instructivo Básico de Usuario — ICEICRAFT (6.º y 7.º Grado)

**ICEICRAFT** es un videojuego educativo 3D estilo vóxel alineado a las Matrices Curriculares de **6.º y 7.º grado** (AP 2026 + PCI) con **100 desafíos totales** (50 por grado, 10 por materia) distribuidos en **5 áreas**: **Matemática**, **Lengua**, **Ciencias Naturales**, **Ciencias Sociales** y **Formación Ética y Ciudadana**.

---

## 1. Cómo jugar (Estudiantes)

1. **Inicia sesión:**
   - Selecciona tu grado (**6.º Grado** o **7.º Grado**) y la pestaña **Estudiante**.
   - Toca tu código escolar en la lista rápida o escríbelo manualmente (ej. `EST-6A-01` o `EST-7A-01`) junto con tu **PIN de 4 dígitos**.
   - No se solicitan correos electrónicos ni datos personales.
2. **Explora el mundo 3D:**
   - Comenzarás en el mundo de **Matemática**.
   - Busca los **cofres dorados** repartidos por el mapa: al abrirlos obtienes pistas de estudio y materiales.
3. **Fabrica herramientas en la Mesa de Crafteo:**
   - Acércate a la **Mesa de Crafteo** en el centro de la plaza (o pulsa el botón **Mesa de Crafteo** arriba a la derecha) para construir la herramienta necesaria con tus materiales.
4. **Resuelve los 10 desafíos del área:**
   - Acércate a cualquier **baliza luminosa** (o abre **Misiones** arriba a la derecha) para iniciar el desafío.
   - Si cometes un error, **no pierdes puntos**: puedes pedir pistas graduadas y volver a intentarlo.
   - Cambia de grado o de materia cuando quieras desde los selectores superiores izquierdos.

---

## 2. Controles en Chromebook

| Acción | Cómo hacerlo |
| :--- | :--- |
| **Caminar** | Teclas `W`, `A`, `S`, `D` o Flechas |
| **Saltar** | Barra espaciadora (`Espacio`) |
| **Mirar alrededor** | Mantén clic y arrastra en el visor 3D (o teclas `Q` / `R`) |
| **Interactuar con cofre / mesa / baliza** | Clic directo sobre el objeto o presiona `E` al acercarte |
| **Modo Explorar / Picar / Construir** | Teclas `1`, `2`, `3` o botones en la barra inferior |
| **Vista 1.ª / 3.ª persona** | Tecla `F` o botón **Vista 3ª P.** |
| **Ocultar barra inferior** | Tecla `H` |

> **Tip de rendimiento:** Si usas una Chromebook escolar con recursos limitados, deja activo el botón **Modo Chromebook** en la barra inferior.

---

## 3. Guía rápida para Docentes

1. **Ingresar al Panel Docente:**
   - En la pantalla de inicio, elige la pestaña **Docente** e ingresa el PIN inicial `2026` (puedes cambiarlo dentro de la pestaña *Estudiantes*).
2. **Administrar el curso:**
   - En **Resumen**, consulta el avance por área y descarga un informe **CSV**.
   - En **Matriz Curricular**, revisa cada desafío con su referencia AP/PCI y habilita o bloquea misiones para el aula.
   - En **Estudiantes**, crea o edita códigos escolares, alias y PINes.
3. **Conectar Google Sheets y publicar en GitHub Pages:**
   - Crea una hoja en Google Sheets → *Extensiones → Apps Script* y pega el archivo `gas/Code.gs`.
   - Haz clic en *Implementar → Nueva implementación → Aplicación web* (Ejecutar como: *Yo* · Acceso: *Cualquier usuario*) y copia la URL `/exec`.
   - Pega esa URL en la pestaña **Google Sheets (.gs)** del panel docente y comparte con tus alumnos el enlace generado (`?api=...`) en Google Classroom.
   - Para alojarlo sin compilación, sube los archivos (`index.html`, `css/`, `js/`, `gas/`) a un repositorio de **GitHub Pages**.
