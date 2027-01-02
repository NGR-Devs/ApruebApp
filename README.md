# ApruebApp

[![Licencia MIT](https://img.shields.io/badge/licencia-MIT-0F6E6E.svg)](LICENSE)
[![Versión](https://img.shields.io/badge/versi%C3%B3n-1.2.2-0F6E6E.svg)](https://github.com/NGR-Devs/ApruebApp/releases/latest)
[![Plataformas](https://img.shields.io/badge/plataformas-Web%20PWA%20%7C%20Android%20APK-2BB5B0.svg)](https://ngr-devs.github.io/ApruebApp/)
[![Contenido](https://img.shields.io/badge/contenido-365%20preguntas%20%2B%20471%20se%C3%B1ales%20RD%20465%2F2025-1B6E42.svg)](public/data/manifest.json)

**ApruebApp** es una aplicación web (PWA) y Android (APK) diseñada para estudiar y practicar el teórico del carnet de conducir en España: permisos **B** (prioritario), **C**, **C+E** y **CAP Mercancías**. Incluye ruta ordenada por **niveles de aprendizaje (1 → 4)**, **glosario interactivo de acrónimos**, **catálogo oficial de señales de tráfico en SVG (RD 465/2025)** con test visual, simulacros con las reglas exactas del examen oficial, repaso de fallos con repetición espaciada, simulador de tacógrafo UE y cuatro temas visuales (**Claro**, **Oscuro**, **Noche** sin luz azul y **Negro OLED**), maniobras prácticas ilustradas y **auto-actualización nativa** en Android.

Funciona **offline-first** (el banco de preguntas, las señales y el progreso se guardan en local) y se actualiza mediante **GitHub Releases** con verificación **SHA-256**, sin reinstalar la app ni borrar tu progreso. El contenido se centra exclusivamente en lo útil para aprobar el teórico.

> **Objetivo:** que aprobar el teórico sea cuestión de práctica diaria, no de suerte.

---

## ✨ Funcionalidades

- **Permisos cubiertos en v1:** B (180 preguntas en 9 bloques ordenados en Niveles 1–4), C (45), C+E (40) y CAP Mercancías (100: 75 comunes + 25 específicas). Total: **365 preguntas**.
- **Ruta guiada por niveles + «Siguiente paso»:** empieza por fundamentos (documentación, ITV, ZBE, glosario y señales) y sube hasta circulación diaria, maniobras/seguridad/puntos y reforma 2026.
- **Catálogo de señales (RD 465/2025):** **471 señales** en 12 categorías, SVG en Dominio Público (Wikipedia ES / Wikimedia Commons), cada una con explicación clara (incluye P-16a bajada / P-16b subida con fuerte pendiente), buscador por código o palabra, filtro «Solo RD 465/2025», vista ampliada y **test visual de señales**.
- **Glosario interactivo de acrónimos:** más de 55 términos explicados desde cero (`MMA`, `VMP`, `RGCir`, `RD 465/2025`, `Permiso por puntos`, `SOA`, `FIVA`, `ADAS`, `ABS`, `ADR`, `CMR`, etc.) pulsables directamente desde temario y explicaciones.
- **Simulacros oficiales exactos:**
  - **B:** 30 preguntas · 3 opciones · 30 min · máx. 3 fallos (sin penalización).
  - **C / C+E:** 20 preguntas · 3 opciones · 20 min · máx. 2 fallos (sin penalización).
  - **CAP Mercancías:** 100 preguntas (75+25) · 4 opciones · 120 min · +1 / −0,5 / 0 en blanco · mín. 50 pts (más modo exprés de 25 preguntas).
- **Índice de preparación (0–100%):** 4 criterios bloqueantes (cobertura ≥ 95%, racha de 10 simulacros oficiales con margen de seguridad, dominio de trampas y novedades 2026 ≥ 95%, y cero bloques < 88%).
- **Temario de repaso rápido (tabs 1 → 10):** bases y glosario, señales 2025, ITV/ZBE/digital, velocidades (compacta sin scroll lateral en móvil), permiso por puntos explicado desde cero, ADAS, novedades 2026, 24 trucos originales con ilustración SVG, fichas C/C+E/CAP (incluida renovación 35 h/5 años) **maniobras del examen práctico** (G, I, K, M y A–F) con esquemas SVG, explicación del **Tacógrafo UE** y **simulador interactivo** (`Reg. (CE) 561/2006`).
- **4 temas visuales WCAG 2.2 AA:** **Claro** (papel cálido), **Oscuro** (pizarra neutra con teal), **Noche** (carbón sepia con ámbar para reducir luz azul) y **Negro OLED** (#000 puro con acentos de color) + texto grande, modales de confirmación accesibles al salir de un test y atajos de teclado (`1`–`4`, `←`/`→`, `F`, `Enter`).
- **Accesibilidad y extras:** lectura en voz alta (TTS), modo Lectura fácil, navegación por pestañas adaptada a escritorio (flechas y rueda del ratón), glosario con `calzada`, `arcén`, `tacógrafo`, etc. y botón **Reportar error** que abre un issue en GitHub.
- **Apoya el proyecto:** botón de donación en Ajustes (web y APK): https://ko-fi.com/irvingngr
- **Iconografía ligera 100% SVG propia (MIT):** sin fuentes externas pesadas ni licencias comerciales.

---

## 📱 Plataformas (Web + APK)

- **Web / PWA (GitHub Pages):** accesible en `https://ngr-devs.github.io/ApruebApp/`, instalable y funcional offline gracias al Service Worker.
- **Android (APK ultraligera):** wrapper nativo mínimo (`Activity` + `WebViewAssetLoader` + `androidx.webkit` + `FileProvider`) con R8, ajuste *edge-to-edge* (`WindowInsets`), barra de estado sincronizada con el tema y soporte de gesto Atrás en Android 13+ (`OnBackInvokedCallback`). **Auto-actualización in-app** (desde v1.2.2): el botón «Descargar e instalar» baja la APK con barra de progreso, verifica SHA-256 y firma, y abre el instalador de Android sin salir de la app. Descarga directa: [ApruebApp.apk](https://github.com/NGR-Devs/ApruebApp/releases/latest/download/ApruebApp.apk).

---

## 🧠 Cómo se estudia (modos)

1. **Simulacro oficial (ciego):** temporizador oficial, sin pistas hasta terminar y revisión filtrable (`Todas / Falladas / Acertadas`) con veredicto **APTO / NO APTO**.
2. **Test rápido configurable:** elige 10, 20 o 30 preguntas aleatorias con corrección inmediata.
3. **Estudio por bloques temáticos:** refuerza los bloques más flojos viendo explicación, base legal y regla mnemotécnica al instante.
4. **Repaso de fallos (repetición espaciada):** intervalos de **1, 3, 7 y 14 días**; una pregunta se marca como dominada tras **3 aciertos consecutivos** y vuelve a cero si se falla.
5. **Solo trampas** y **Novedades 2026:** práctica específica de matices de examen y reformas vigentes.
6. **Preguntas no vistas, Modo Repaso y Práctica infinita:** cubre el 100 % del banco, lee la respuesta correcta directamente o practica sin límite.

---

## 📚 Contenido normativo y versionado

Verificado a **diciembre de 2026** (se distinguen normas ya vigentes de reformas y borradores):

| Norma | Estado a dic-2026 | Aplicación en ApruebApp |
| --- | --- | --- |
| [RDL 6/2015](https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722) | Vigente | Permiso por puntos (Anexos II y IV), art. 14 pruebas alcohol/drogas |
| [RD 1428/2003 (RGCir)](https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514) | Vigente (consolidado) | Velocidades, alumbrado, señales, carga (art. 15) y maniobras |
| [RD 518/2026, de 24 de junio](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-13889) | Vigente desde 01/10/2026 | Usuarios vulnerables, -20 km/h a ciclistas fuera de poblado, casco bici y cinturón sin exenciones previas, VMP, motos por arcén señalizado (≤ 30 km/h), pasillo de emergencia |
| [RD 159/2021 / V-16 conectada](https://www.dgt.es/comunicacion/notas-de-prensa/20260930-reforma-del-reglamento-de-circulacion-usuarios-vulnerables/) | Obligatoria desde 01/01/2026 | Sustitución definitiva de triángulos por baliza V-16 conectada (DGT 3.0) |
| [Directiva (UE) 2025/2205](https://eur-lex.europa.eu/legal-content/ES/ALL/?uri=OJ:L_202502205) | DOUE 05/11/2025 · transposición hasta 26/11/2028 | Ficha sobre Permiso Móvil Europeo en la Cartera Digital UE frente a `miDGT` (solo España) |
| [RD 818/2009 (RGCon)](https://www.boe.es/buscar/act.php?id=BOE-A-2009-9481) | Vigente | Permisos B, C, C+E y maniobras de circuito cerrado (Anexo V) |
| [Reglamento (CE) 561/2006](https://eur-lex.europa.eu/legal-content/ES/ALL/?uri=CELEX:32006R0561) | Vigente UE | Tiempos de conducción, pausas (15+30) y descansos (simulador interactivo) |
| Propuesta alcoholemia 0,10 mg/l | Borrador no aprobado | Informativo únicamente; en examen rigen `0,25 / 0,15 / 0,0` |

> **Versionado:** `public/data/manifest.json` guarda `schema_version`, número de preguntas y el hash `SHA-256` de cada archivo `questions_*.json`. Al sincronizar desde GitHub Releases solo se descargan los bancos modificados.

---

## 🏗️ Arquitectura

- **Frontend:** Vanilla JS (ES Modules) + Vanilla CSS + Vite (`base: './'`) + Vitest. Sin frameworks pesados ni fuentes bloqueantes.
- **Almacenamiento offline-first:** IndexedDB (`apruebapp_db`: `banks`, `question_stats`, `exam_history`, `meta`) con fallback automático en memoria y `localStorage` para tema/preferencias.
- **Sincronización incremental:** consulta `https://api.github.com/repos/NGR-Devs/ApruebApp/releases/latest`, compara `schema_version` y `SHA-256`, valida integridad antes de guardar y conserva estadísticas e historial.
- **Esquema JSON por pregunta:**
  ```json
  {
    "id": "B-VEL-001",
    "license_type": "B",
    "topic": "velocidades",
    "is_trap": true,
    "is_update_2026": true,
    "law_ref": "Art. 85 RGCir mod. por RD 518/2026 (BOE-A-2026-13889)",
    "sign_id": null,
    "question_text": "...",
    "options": [
      { "key": "A", "text": "..." },
      { "key": "B", "text": "..." },
      { "key": "C", "text": "..." }
    ],
    "correct_key": "A",
    "explanation": "...",
    "mnemonic_trick": "...",
    "content_version": "2026.12.1"
  }
  ```
- **GitHub Actions de bajo consumo:**
  - `ci.yml`: solo en PRs y ramas distintas de `main` (tests + validación + build, 0 artefactos).
  - `pages.yml`: en cada push a `main`, **y automáticamente tras cada release** (`workflow_run`), más ejecución manual (despliegue directo a GitHub Pages).
  - `release-apk.yml`: **únicamente en tags `v*.*.*` o manual**, con `--no-daemon --no-build-cache` y publicación directa en **GitHub Releases** (0 MB de cuota de artefactos de Actions). Añade al `manifest.json` el SHA-256 de la APK.

---

## 🚀 Instalación / descarga

### Web (GitHub Pages)
Activa **Settings → Pages → Source: GitHub Actions** en el repositorio y abre `https://ngr-devs.github.io/ApruebApp/`.

### Android (APK)
Descarga la última APK desde [GitHub Releases](https://github.com/NGR-Devs/ApruebApp/releases) e instálala (habilitando orígenes desconocidos). A partir de la v1.2.2, las siguientes versiones se instalan desde **Ajustes → Buscar actualizaciones** dentro de la propia app (pedirá el permiso «Instalar apps desconocidas» la primera vez).

> **Firma:** Android solo permite actualizar encima si todas las APK usan la misma clave. Las releases se firman con un keystore fijo definido en los secretos de Actions `KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`, `KEY_ALIAS` y `KEY_PASSWORD`. Si no existen, el workflow firma con clave debug efímera (instalable, pero no actualizable encima). Nunca subas el `.keystore` al repositorio.

### Desarrollo local
```bash
npm install
npm run build:manifest   # recalcula manifest.json + SHA-256
npm run validate:data    # valida esquema, unicidad y hashes
npm test                 # suite Vitest
npm run dev              # servidor local de desarrollo
npm run build            # genera dist/ (incluye .nojekyll)
npm run sync:android     # copia dist/ a android/app/src/main/assets/www/
```

---

## 🗺️ Roadmap

- Permisos adicionales fuera de alcance v1: **AM, A1, A2, A, B+E, D y D+E** (+ CAP Viajeros).
- Ampliación progresiva del banco de preguntas revisado por instructores y changelog de erratas.
- Soporte multi-idioma: castellano (v1), catalán, euskera, gallego y valenciano.
- Notificaciones locales opcionales de repaso espaciado en Android.

---

## ⚖️ Aviso legal y licencia

- **No afiliación:** ApruebApp es un proyecto independiente y no tiene afiliación, patrocinio ni relación oficial con la Dirección General de Tráfico (DGT) ni con ningún organismo público.
- **Banco propio:** las preguntas oficiales de examen de la DGT no son de dominio público. Todas las preguntas, explicaciones y reglas mnemotécnicas incluidas en este repositorio son redacción original basada en normativa pública (BOE / DOUE).
- **Privacidad (RGPD):** no se usan cuentas obligatorias, cookies de seguimiento ni analítica de terceros. El progreso permanece exclusivamente en el dispositivo del usuario.
- **Licencia:** distribuido bajo [Licencia MIT](LICENSE).

---

### Topics sugeridos para el repositorio
`dgt` · `carnet-de-conducir` · `teorico-dgt` · `examen-teorico` · `simulacro` · `autoescuela` · `permiso-b` · `permiso-c` · `cap` · `españa` · `pwa` · `android` · `apk` · `offline-first` · `study-app` · `quiz`
