# ArquiCode Hub

Sitio estático para distribuir herramientas de AutoCAD, Excel, Python y LaTeX.

## Modelo de uso

- **Vercel:** sitio público y descargas directas.
- **GitHub:** código fuente, versiones, ayuda comunitaria y contribuciones.
- El visitante normal no necesita entrar a GitHub para descargar.

## Configuración inicial

1. Reemplaza `TU-USUARIO` en `assets/app.js`.
2. Sube todos los archivos a un repositorio.
3. Activa GitHub Discussions si deseas usarlo como foro.
4. Importa el repositorio en Vercel.
5. Framework preset: `Other`.
6. Build command: vacío.
7. Output directory: `.`

## Añadir una herramienta

1. Guarda el ZIP dentro de `downloads/`.
2. Agrega un objeto nuevo al arreglo `tools` en `assets/app.js`.
3. Incluye nombre, categoría, versión, requisitos, contenido e instalación.
4. Confirma que `file` apunte a `/downloads/nombre.zip`.

## Nota sobre archivos grandes

Este proyecto está pensado para paquetes pequeños o medianos. Para archivos muy grandes conviene usar almacenamiento de objetos y conservar el mismo botón de descarga en la página.
