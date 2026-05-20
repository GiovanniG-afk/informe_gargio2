# informe_gargio

Sitio React (Vite) que presenta el análisis legal del caso EMCO Chile 2023 según las instrucciones y la rúbrica de la evaluación.

Estructura relevante:
- `src/components/` — componentes React por sección (ya creados).
- `public/docs/informe_gargio/` — archivos Markdown con el contenido del informe.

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
1. Subir el repositorio a GitHub llamado `informe_gargio2` si `informe_gargio` ya existe.
2. Conectar el repositorio en Vercel (Framework: Vite). Vercel detecta `npm run build`.
3. Asegurar que la carpeta `public/docs/informe_gargio` esté incluida en el repo.

Notas:
- Node no está disponible en este entorno, por lo que no ejecuté `npm install`.
- Si quieres, puedo crear un `.gitignore`, iniciar un repositorio local y preparar los commits con mensajes descriptivos para cumplir el criterio de la rúbrica.
