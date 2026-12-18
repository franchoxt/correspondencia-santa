# SPEC.md — La Correspondencia de Santa

## 1. Objetivo

**La Correspondencia de Santa** es una aplicación web interactiva con temática navideña que permite a cualquier persona escribir y enviar una carta al Polo Norte (indicando su nombre, ciudad y mensaje) y recibir al instante una respuesta personalizada de Santa Claus en formato de postal navideña, además de consultar las cartas enviadas recientemente.

La aplicación está diseñada con una arquitectura simple, responsiva y lista para desplegarse en contenedor sobre **Google Cloud Run**.

---

## 2. Stack técnico

- **Framework:** Next.js 15 (App Router, `output: "standalone"`)
- **Lenguaje:** TypeScript (`strict: true`)
- **UI y Estilos:** React 19 + Tailwind CSS v4 (`@tailwindcss/postcss`)
- **Runtime:** Node.js (imagen base `node:22-alpine` en producción)
- **Despliegue:** Docker multi-etapa compatible con Google Cloud Run (`0.0.0.0:8080`)

---

## 3. Funcionalidades

### Formulario de carta (`CartaForm`)
- Tres campos obligatorios:
  - **Tu nombre** (`nombre`, hasta 80 caracteres)
  - **Tu ciudad** (`ciudad`, hasta 80 caracteres)
  - **Tu carta para Santa** (`carta`, hasta 500 caracteres con contador en vivo `X/500`)
- **Chips de sugerencias rápidas** para rellenar o complementar el texto de la carta con un clic.
- Botón **"Enviar carta al Polo Norte"** con prevención de doble envío y validación en cliente y servidor.
- Estado de carga visible al enviar: *"Los elfos están entregando tu carta..."* (con una duración mínima perceptible de ~1 segundo al enviar para asegurar que la transición sea visible incluso con respuestas locales rápidas).

### Postal de Santa (`BuzonPostal` — pestaña "Postal de Santa")
- Presenta la respuesta generada por Santa con apariencia de postal real:
  - **Borde tipo sello postal / correo aéreo** alrededor de la tarjeta y timbre postal perforado en la esquina.
  - **Tipografía manuscrita** para el mensaje de respuesta de Santa y la firma **"Santa Claus, Polo Norte"**.
  - Matasellos del Polo Norte, nombre y ciudad del destinatario, mensaje original citado y fecha/hora.
- Las respuestas se generan mediante `generarRespuesta({ nombre, ciudad, carta })` en `src/lib/santa.ts`, eligiendo entre 4 plantillas cálidas en español que mencionan a los elfos, a Rodolfo y al trineo.

### Cartas recientes (`BuzonPostal` — pestaña "Cartas recientes")
- Lista las últimas cartas recibidas (hasta 25 en memoria, ordenadas de la más reciente a la más antigua).
- Consulta `GET /api/carta` al cambiar a la pestaña y se actualiza automáticamente tras cada envío exitoso.
- Permite abrir cualquier carta del listado con el botón **"Ver postal"** para visualizar su respuesta en la pestaña **"Postal de Santa"**.

### Animación ambiental de nieve (`NieveFondo`)
- Animación CSS sutil de copos de nieve cayendo en el fondo (`pointer-events-none`, `aria-hidden="true"`, detrás del contenido principal) usando únicamente transformaciones aceleradas por GPU (`translate3d` y `opacity`).
- Optimizada para celular (cantidad reducida de copos en pantallas pequeñas) y respeta `prefers-reduced-motion: reduce` para no afectar la legibilidad ni el rendimiento.

### Imágenes e ilustraciones navideñas (`public/images/`)
La interfaz incorpora ilustraciones festivas con estética cálida de cuento navideño distribuidas en distintas zonas de la web:
- **Polo Norte (`public/images/polo-norte-banner.jpg`):** Ilustración panorámica en el encabezado principal (`src/app/page.tsx`) con cabañas nevadas, luces cálidas y paisaje del Polo Norte.
- **Elfos trabajadores (`public/images/elfos-taller.jpg`):** Ilustración en el panel del formulario (`CartaForm`) y en el estado de carga *"Los elfos están entregando tu carta..."* (`BuzonPostal`), mostrando a los elfos clasificando y preparando correspondencia.
- **Santa Claus, renos y trineo (`public/images/santa-renos-trineo.jpg`):** Ilustración destacada en la vista **"Postal de Santa"** y en el encabezado del buzón (`BuzonPostal`).
- **Árboles navideños (`public/images/arbol-navidad.jpg`):** Ilustración decorativa en la pestaña **"Cartas recientes"** y en los estados vacíos del buzón (`BuzonPostal`).

---

## 4. Estructura de archivos

```text
corespondencia_santa/
├── .dockerignore
├── .gcloudignore
├── .gitignore
├── Dockerfile
├── SPEC.md
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tsconfig.json
├── public/
│   ├── .gitkeep
│   └── images/
│       ├── arbol-navidad.jpg         # Ilustración de árboles navideños decorados
│       ├── elfos-taller.jpg          # Ilustración de elfos trabajadores del Polo Norte
│       ├── polo-norte-banner.jpg     # Ilustración panorámica del Polo Norte
│       └── santa-renos-trineo.jpg    # Ilustración de Santa Claus, los renos y el trineo
└── src/
    ├── app/
    │   ├── api/
    │   │   └── carta/
    │   │       └── route.ts          # Endpoints GET y POST /api/carta
    │   ├── globals.css               # Configuración de Tailwind CSS v4 y estilos postales
    │   ├── layout.tsx                # Layout raíz y metadatos en español
    │   └── page.tsx                  # Página principal en dos paneles (SSR force-dynamic)
    ├── components/
    │   ├── BuzonPostal.tsx           # Panel derecho: pestañas Postal de Santa y Cartas recientes
    │   ├── CartaForm.tsx             # Panel izquierdo: formulario, chips y contador
    │   ├── CorrespondenciaApp.tsx    # Estado compartido entre formulario y buzón
    │   └── NieveFondo.tsx            # Animación sutil de nieve cayendo en el fondo
    └── lib/
        ├── santa.ts                  # Función generarRespuesta() con plantillas en español
        ├── store.ts                  # Almacén en memoria (globalThis, máx. 25 cartas)
        └── types.ts                  # Tipos compartidos y MAX_CARTA_LENGTH = 500
```

---

## 5. Cómo correr en local

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Ejecutar en modo desarrollo:**
   ```bash
   npm run dev
   ```
   Abrir [http://localhost:3000](http://localhost:3000).

3. **Probar el build de producción (modo standalone en el puerto 8080):**
   ```bash
   npm run build
   node .next/standalone/server.js
   ```
   *(En Windows PowerShell, puedes fijar puerto y host antes de ejecutar: `$env:PORT="8080"; $env:HOSTNAME="127.0.0.1"; node .next/standalone/server.js`.)*

---

## 6. Cómo desplegar en Cloud Run

El proyecto incluye `output: "standalone"` en `next.config.ts`, un `Dockerfile` multi-etapa que escucha en `0.0.0.0:8080` y archivos `.dockerignore` / `.gcloudignore` configurados.

1. **Verificar proyecto y APIs habilitadas** (`run.googleapis.com`, `cloudbuild.googleapis.com`, `artifactregistry.googleapis.com`):
   ```bash
   gcloud config list
   gcloud services enable run.googleapis.com cloudbuild.googleapis.com artifactregistry.googleapis.com
   ```

2. **Desplegar desde el código fuente con Cloud Run:**
   ```bash
   gcloud run deploy corespondencia-santa \
     --source . \
     --region us-central1 \
     --allow-unauthenticated \
     --port 8080
   ```

---

## 7. Decisiones tomadas

- **Respuestas prediseñadas sin IA (`src/lib/santa.ts`):** Se implementó `generarRespuesta({ nombre, ciudad, carta })` con plantillas en español y selección determinista por hash simple. El handler `POST /api/carta` ya utiliza `await generarRespuesta(...)`, por lo que reemplazarla por una función `async` conectada a un modelo de IA no requiere cambios en la API ni en la interfaz.
- **Almacenamiento en memoria (`src/lib/store.ts`):** Las cartas se guardan en un arreglo en memoria (`globalThis.__santaCartasStore`) con un límite de 25 registros recientes (`MAX_RECENT_LETTERS`). Esto evita dependencias de base de datos en la primera versión, aunque los datos se reinician cuando la instancia de Cloud Run escala a cero o se redespliega.
- **Fuentes del sistema en lugar de descarga remota en build:** En `src/app/layout.tsx` y `src/app/globals.css` se usan pilas tipográficas locales (`Georgia` / `ui-sans-serif`) para garantizar compilaciones reproducibles sin depender de acceso externo a Google Fonts durante el build.
- **Output `standalone` y contenedor no-root:** El `Dockerfile` ejecuta `node server.js` con el usuario `nextjs` para reducir el tamaño de la imagen y mejorar la seguridad en Cloud Run.
- **Imágenes locales optimizadas sin dependencias nativas extra:** Se configuran los recursos visuales estáticos en `public/images/` (con `images: { unoptimized: true }` en `next.config.ts`) para garantizar compatibilidad directa con `next/image` en Docker Alpine sin requerir `sharp`.

---

## 8. Pendientes

- **Conectar un modelo de IA para las respuestas de Santa:** Reemplazar la lógica de plantillas en `src/lib/santa.ts` (`generarRespuesta`) por una integración con un LLM (por ejemplo, Gemini API / Vertex AI), manteniendo el tono cálido, el uso de `nombre` y `ciudad`, y manejo de errores/timeout.
- **Persistencia permanente de las cartas:** Sustituir `src/lib/store.ts` por una base de datos persistente (como Cloud Firestore, Cloud SQL / PostgreSQL o Supabase) para conservar el historial entre reinicios y múltiples réplicas de Cloud Run.
- **Moderación y control de abuso:** Agregar rate limiting en `POST /api/carta` y filtrado básico de contenido antes de publicar cartas en la pestaña **"Cartas recientes"**.
- **Pruebas automatizadas:** Incorporar pruebas unitarias para `generarRespuesta` / validaciones de `/api/carta` y pruebas end-to-end del flujo de envío.
