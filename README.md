# Bomberos Chiquinquirá — Sitio Web Institucional V1

Sitio web institucional **multi-página** del **Cuerpo de Bomberos Voluntarios de Chiquinquirá**, Boyacá, Colombia.  
Construido con **React + Vite + React Router** y CSS propio. Sin backend, sin base de datos.

> **Versión 1 — Netamente informativa.** No hay formularios, envío de datos, buscadores ni filtros.
> Las funcionalidades dinámicas se habilitarán en la Versión 2 (Django + API REST).

---

## Requisitos

- Node.js 18 o superior
- npm 9 o superior

---

## Instalación y desarrollo

```bash
cd bomberos-chiquinquira
npm install
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173).

---

## Compilar para producción

```bash
npm run build
```

Los archivos estáticos quedan en `dist/`.

```bash
npm run preview    # Previsualizar el build
```

---

## Mapa de rutas

| Ruta | Página | Contenido |
|---|---|---|
| `/` | Inicio | Hero, tarjeta 119, contadores, accesos rápidos, 3 noticias, estaciones |
| `/entidad` | Nuestra Entidad | Quiénes somos, misión, visión, valores, organigrama, consejo |
| `/atencion-al-ciudadano` | Atención al Ciudadano | PQRS, canales, tiempos, aviso «próximamente» |
| `/certificados` | Certificados | Qué es, tipos, requisitos, cómo solicitar, aviso «próximamente» |
| `/transparencia` | Transparencia | Bloque informativo con placeholders |
| `/prensa` | Prensa | Listado fijo de noticias — sin filtros ni detalle |
| `/estaciones` | Estaciones | Mapa iframe + tarjetas con «Ir ahora» |
| `*` | 404 | Mensaje claro y enlace al inicio |

---

## Estructura de carpetas

```
bomberos-chiquinquira/
├── public/
│   ├── _redirects               ← SPA redirect para Netlify
│   ├── vercel.json              ← SPA rewrite para Vercel
│   ├── favicon.svg
│   └── logo-placeholder.svg
├── src/
│   ├── data/                    ← TODA la información del sitio
│   │   ├── site.js              ← Datos globales (topBar, header, footer)
│   │   ├── home.js              ← Hero, stats, accesos rápidos
│   │   ├── entity.js            ← Quiénes somos, misión, visión, etc.
│   │   ├── attention.js         ← PQRS, canales, tiempos de respuesta
│   │   ├── certificates.js      ← Tipos, requisitos, pasos
│   │   ├── transparency.js      ← Categorías y documentos
│   │   ├── news.js              ← Noticias y actividades
│   │   └── stations.js          ← Estaciones y mapa
│   ├── pages/                   ← Un componente por ruta
│   │   ├── Home.jsx / .css
│   │   ├── Entity.jsx / .css
│   │   ├── Attention.jsx / .css
│   │   ├── Certificates.jsx / .css
│   │   ├── Transparency.jsx / .css
│   │   ├── Press.jsx / .css
│   │   ├── Stations.jsx / .css
│   │   └── NotFound.jsx / .css
│   ├── components/              ← Bloques reutilizables
│   │   ├── AccessibilityBar/
│   │   ├── TopBar/
│   │   ├── Header/              ← NavLink + aria-current
│   │   ├── Footer/              ← Link de React Router
│   │   ├── Breadcrumb/
│   │   ├── PageHeader/
│   │   ├── ComingSoon/          ← Banner «próximamente»
│   │   ├── EmergencyStats/
│   │   ├── NewsCard/
│   │   ├── StationCard/
│   │   └── FloatingEmergency/
│   ├── hooks/
│   │   ├── useAccessibility.js  ← 7 controles, persiste en localStorage
│   │   └── usePageSetup.js      ← Scroll top + foco + document.title
│   ├── routes.jsx               ← Definición centralizada de rutas
│   ├── App.jsx                  ← Layout con <Outlet />
│   ├── App.css
│   ├── main.jsx
│   └── styles/
│       ├── variables.css
│       └── global.css
├── index.html
└── README.md
```

---

## ¿Cómo actualizar el contenido?

**Todo el contenido vive en `src/data/`**, dividido por página.

| Página | Archivo de datos |
|---|---|
| Datos globales (menú, pie, contacto) | `site.js` |
| Inicio | `home.js` |
| Nuestra Entidad | `entity.js` |
| Atención al Ciudadano | `attention.js` |
| Certificados | `certificates.js` |
| Transparencia | `transparency.js` |
| Prensa (noticias) | `news.js` |
| Estaciones | `stations.js` |

### Ejemplo: cambiar el teléfono

```js
// En src/data/site.js — Antes:
phone: { label: 'Teléfono', number: '[TELÉFONO FIJO]', href: 'tel:[TELÉFONO FIJO]' },

// Después:
phone: { label: 'Teléfono', number: '(7) 726-1234', href: 'tel:+577261234' },
```

### Lista completa de placeholders

Todos los placeholders están marcados con corchetes `[…]`. La tabla indica qué dato se necesita, en qué archivo se edita y en qué campo exacto.

#### `src/data/site.js` — Datos globales (barra superior, menú y pie de página)

| Placeholder | Campo en el archivo | Dato requerido |
|---|---|---|
| `[TELÉFONO FIJO]` | `topBar.phone.number` y `topBar.phone.href` | Número de teléfono fijo (ej. `(7) 726-1234`) y `tel:+577261234` |
| `[CORREO INSTITUCIONAL]` | `topBar.email.address` y `topBar.email.href` | Correo oficial (ej. `info@bomberoschiquinquira.gov.co`) |
| `[TELÉFONO FIJO]` | `footer.contact.phone.value` y `.href` | Mismo número de teléfono fijo |
| `[CORREO INSTITUCIONAL]` | `footer.contact.email.value` y `.href` | Mismo correo oficial |
| `[LEMA INSTITUCIONAL]` | `footer.entitySlogan` | Lema o eslogan oficial de la entidad |
| `[NÚMERO DE NIT]` | `footer.nit` | NIT de la entidad (ej. `NIT: 123.456.789-0`) |
| `/logo-placeholder.svg` | `header.logo.src` | Ruta al logo oficial (ej. `/logo-oficial.svg`) |

#### `src/data/home.js` — Inicio

| Placeholder | Campo en el archivo | Dato requerido |
|---|---|---|
| `[LEMA INSTITUCIONAL]` | `hero.subtitle` | Lema o eslogan oficial |
| `[MES / AÑO] — [MES / AÑO]` | `stats.period` | Período de las estadísticas (ej. `Enero 2025 — Junio 2025`) |
| `0` (×4) | `stats.items[*].value` | Cifras reales de cada tipo de emergencia |

#### `src/data/entity.js` — Nuestra Entidad

| Placeholder | Campo en el archivo | Dato requerido |
|---|---|---|
| `[MISIÓN INSTITUCIONAL …]` | `mission.text` | Texto oficial de la misión institucional |
| `[VISIÓN INSTITUCIONAL …]` | `vision.text` | Texto oficial de la visión institucional |
| `null` | `orgChart.imageSrc` | Ruta a la imagen del organigrama (ej. `/organigrama.png`) — cuando se ponga, desaparece el aviso de próximamente |
| `[CARGO 1]` … `[CARGO 4]` | `officers.items[*].rank` | Rango oficial de cada miembro del consejo |
| `[NOMBRE OFICIAL 1]` … `[NOMBRE OFICIAL 4]` | `officers.items[*].name` | Nombre completo de cada oficial |
| `[FUNCIÓN]` (×4) | `officers.items[*].role` | Función o descripción del cargo |

#### `src/data/attention.js` — Atención al Ciudadano / PQRS

| Placeholder | Campo en el archivo | Dato requerido |
|---|---|---|
| `[CORREO INSTITUCIONAL]` | `channels.items[0].lines[1]`, `.href` | Correo oficial |
| `[TELÉFONO FIJO]` | `channels.items[1].lines[0]`, `.href` | Teléfono fijo |
| `[DIRECCIÓN SEDE PRINCIPAL]` | `channels.items[2].lines[0]` | Dirección completa de la sede principal |
| `[HORARIO HÁBIL]` | `channels.items[2].hint` | Horario de atención (ej. `Lunes a viernes, 8 a.m. – 5 p.m.`) |

#### `src/data/certificates.js` — Certificados

| Placeholder | Campo en el archivo | Dato requerido |
|---|---|---|
| `[TELÉFONO FIJO]` | `howToRequest.steps[0].href`, `channels[0].value` y `.href` | Teléfono fijo |
| `[CORREO INSTITUCIONAL]` | `howToRequest.steps[1].href`, `channels[1].value` y `.href` | Correo oficial |

#### `src/data/transparency.js` — Transparencia

| Placeholder | Campo en el archivo | Dato requerido |
|---|---|---|
| `[AÑO]` (×2) | `categories[0].items[0].label`, `categories[1].items[0].label` | Año de los documentos de gestión y presupuesto |
| `href: '#'` (×9 ítems) | `categories[*].items[*].href` | URL o ruta del documento real |
| `[CORREO INSTITUCIONAL]` | `pqr.email` y `pqr.emailHref` | Correo oficial |

#### `src/data/news.js` — Prensa

| Placeholder | Campo en el archivo | Dato requerido |
|---|---|---|
| `[FECHA]` (×6) | `items[*].date` | Fecha de publicación de cada noticia (ej. `15 de enero de 2025`) |
| `/news-placeholder-1.jpg` … `-6.jpg` | `items[*].image` | Ruta a la fotografía real de cada noticia |
| Títulos y resúmenes | `items[*].title`, `items[*].summary` | Contenido real de cada noticia |

#### `src/data/stations.js` — Estaciones

| Placeholder | Campo en el archivo | Dato requerido |
|---|---|---|
| `[NOMBRE ESTACIÓN PRINCIPAL]` | `items[0].name` | Nombre oficial de la sede principal |
| `[NOMBRE ESTACIÓN 2]` | `items[1].name` | Nombre oficial de la segunda estación |
| `[DIRECCIÓN COMPLETA]` (×2) | `items[*].address` | Dirección postal completa de cada estación |
| `[TELÉFONO FIJO]` (×2) | `items[*].phone` | Teléfono directo de cada estación |
| URL de Google Maps (×2) | `items[*].mapsHref` | Enlace directo a la ubicación en Google Maps |
| URL del iframe | `mapEmbed` | Código de embed de Google Maps con la ubicación real |

#### Archivos de imagen por colocar en `public/`

| Archivo esperado | Dónde se usa |
|---|---|
| `logo-oficial.svg` (o `.png`) | Logo en el encabezado — actualizar `site.js` con la ruta |
| `organigrama.png` | Organigrama en `/entidad` — actualizar `entity.js` con la ruta |
| `news-placeholder-1.jpg` … `news-placeholder-6.jpg` | Fotos de noticias — hasta que existan, se muestra un recuadro gris automáticamente |

### Reemplazar el logo

Coloca el logo en `public/logo-oficial.svg` y en `site.js`:
```js
logo: { src: '/logo-oficial.svg', alt: '...' },
```

### Agregar noticias

En `src/data/news.js`, agrega objetos al array `items`:
```js
{ id: 'nueva', category: '...', title: '...', date: '...', summary: '...', image: '/foto.jpg', imageAlt: '...' },
```

---

## Despliegue (SPA con rutas)

Este sitio usa **React Router con rutas del lado del cliente**. Para que al recargar una ruta (ej. `/entidad`) no dé error 404, el servidor debe redirigir todas las rutas a `index.html`.

### Netlify

Incluido automáticamente: `public/_redirects` con:
```
/*  /index.html   200
```

### Vercel

Incluido: `public/vercel.json` con:
```json
{ "rewrites": [{ "source": "**", "destination": "/index.html" }] }
```

### Apache (.htaccess)

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

### Nginx

```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

---

## Notas para el equipo de desarrollo

La arquitectura de la Versión 1 es estática y sin dependencias de backend. Para activar funcionalidades dinámicas en fases posteriores:

1. Cada archivo de `src/data/` se reemplaza por un hook que haga `fetch` a la API correspondiente.
2. Los componentes ya reciben datos por props — **no requieren cambios**.
3. Las rutas están centralizadas en `routes.jsx` — fácil de agregar rutas dinámicas (detalle de noticia, panel administrativo).
4. Los avisos «próximamente» (`ComingSoon` en `/certificados` y `/atencion-al-ciudadano`) se reemplazan por los formularios reales cuando el backend esté listo.

---

## Accesibilidad (WCAG 2.1 AA)

- Barra de accesibilidad: aumentar/disminuir texto, alto contraste, escala de grises, subrayar enlaces, fuente legible, restablecer.
- Preferencias guardadas en `localStorage`.
- HTML semántico: `header`, `nav`, `main`, `section`, `footer`, `article`.
- Enlace «Ir al contenido principal» activable con Tab.
- Migas de pan con `aria-current`.
- Menú con `aria-expanded`, `aria-controls`, cierre con Escape.
- NavLink activo con `aria-current="page"`.
- Foco visible en todos los elementos interactivos.
- Foco movido al contenido principal al cambiar de ruta.
- Respeta `prefers-reduced-motion`.
- Texto alternativo en imágenes.

---

## Licencia

Código desarrollado para uso interno del **Cuerpo de Bomberos Voluntarios de Chiquinquirá**.  
Versión 1.0 — Entrega: 9 de diciembre de 2026.
