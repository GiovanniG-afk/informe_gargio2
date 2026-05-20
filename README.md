# informe_gargio

Sitio React (Vite) que presenta el análisis legal del caso EMCO Chile 2023 según las instrucciones y la rúbrica de la evaluación.

Estructura relevante:
- `src/components/` — componentes React por sección (ya creados).
- `docs_gargio/` — archivos Markdown con el contenido del informe.
- `public/docs_gargio/` — copia de los archivos Markdown para servirlos desde el sitio.

Instalación y ejecución (requiere Node.js >= 18):

```bash
npm install
npm run dev
```

Construir y previsualizar:

```bash
npm run build
npm run preview
```

Despliegue en Vercel:
1. Subir el repositorio a GitHub con el nombre `informe_gargio` o el patrón `informe_<aaa><nnn>` que corresponda.
2. Conectar el repositorio en Vercel (Framework: Vite). Vercel detecta `npm run build`.
3. Asegurar que la carpeta `public/docs_gargio` esté incluida en el repo.

Cómo ver la URL de Vercel:

- En el dashboard de Vercel: abre https://vercel.com, selecciona tu proyecto y revisa la sección "Domains" o la página del deployment — ahí aparece la URL pública.
- Desde la CLI (si tienes `vercel` instalado y autenticado):

```bash
npx vercel ls
npx vercel --prod
```

- En GitHub: si usaste la integración Vercel/GitHub, la URL aparece en la página del deployment dentro del panel de Vercel o en los checks del commit desplegado.

Si quieres que añada el badge de Vercel en el `README.md`, pégame aquí la URL pública del sitio (por ejemplo `https://mi-proyecto.vercel.app`) y lo inserto.

Generación automática de PDF:

- Añadí un GitHub Action que genera `informe_gargio.pdf` a partir de los markdown y lo sube como artifact. Puedes ejecutar el workflow manualmente desde la pestaña "Actions" en GitHub o dejar que se ejecute en cada push a `main`.

Notas:
- Node no está disponible en este entorno, por lo que no ejecuté `npm install`.
- Si quieres, puedo crear un `.gitignore`, preparar commits adicionales o añadir badges (CI + Vercel) una vez me pases la URL de Vercel.

Probar renderizado dinámico de Markdown:

- He añadido un componente que carga y renderiza los archivos Markdown en `public/docs/informe_gargio` en tiempo de ejecución.
- Para probar localmente:

```bash
npm install
npm run dev
```

- Abre `http://localhost:5173` y desplázate al final de la página para ver "Documento: contenido Markdown".

Integración continua (CI):

- He añadido una GitHub Action que construye el sitio automáticamente en cada push a `main`.
- Badge del workflow (se mostrará cuando la Action corra):

	![CI](https://github.com/GiovanniG-afk/informe_gargio2/actions/workflows/ci.yml/badge.svg)

Badge de despliegue (Vercel):

[![Vercel Deploy](https://img.shields.io/website?down_message=down&label=Vercel&up_message=online&url=https%3A%2F%2Fvercel.com%2Fgiovannig-afks-projects%2Finforme-gargio2)](https://vercel.com/giovannig-afks-projects/informe-gargio2)

Sitio en vivo: https://informe-gargio2.vercel.app

Badge directo al dominio público:

[![Live Site](https://img.shields.io/website?down_message=down&label=Live%20Site&up_message=online&url=https%3A%2F%2Finforme-gargio2.vercel.app)](https://informe-gargio2.vercel.app)
