# Carlos Lope — Portfolio

Web estática (HTML + CSS + JavaScript, sin dependencias ni compilación). Funciona abriendo `index.html` o publicada en GitHub Pages.

## Estructura
```
index.html        estructura general (cabecera, portada, About me)
css/styles.css    estilos (colores en las primeras líneas: --bg, --ink)
js/data.js        CONTENIDO: proyectos, textos EN/ES, palabras clave, fotos
js/i18n.js        idiomas: inglés y español + lista de idiomas del selector
js/i18n/*.js      traducciones: de, fr, zh, ja (se cargan al elegirlas)
js/main.js        genera páginas, galerías, carrusel, selector de idioma y la portada con títulos que se mueven
assets/img/       fotos
```

## Cómo se navega
- **Portada:** títulos de proyecto en movimiento; clic abre el proyecto.
- **Menú de abajo:** About me, Projects (todos menos el photobook) y Books (日本 photobook). Son galerías horizontales en blanco y negro, con el nombre encima de cada foto.
- **Idioma:** selector arriba a la derecha (English, Español, 中文, 日本語, Deutsch, Français). Se recuerda la elección.
- **Proyecto:** `back` (a su galería) y `next` (siguiente proyecto). Las palabras clave subrayadas abren la lista de proyectos que la comparten.
- Cada vista tiene su propia dirección (`#nara-table`, `#projects`, `#tag-mdf`…), así que se pueden compartir enlaces directos.

## Editar contenido
Todo está en `js/data.js`: textos, `tags`, `cover` (foto de la galería), `images`/`layout` (composición de fotos) y `LANDING` (nombre en la portada).
En las galerías horizontales, `coverPos` (encuadre, p. ej. `"6.5% 50%"`) y `coverAr` (proporción ancho/alto) ajustan cómo se recorta la foto de cada proyecto.

## Traducciones
- Textos largos de cada proyecto: EN y ES en `js/data.js`; DE, FR, ZH y JA en `js/i18n/<idioma>.js` (campo `p`).
- Menús, About me y palabras clave: campos `ui` y `tags` de cada archivo de idioma.
- Para añadir un idioma: crea `js/i18n/xx.js` con el mismo formato y añádelo a `LANGS` en `js/i18n.js`.
- Las traducciones al chino, japonés, alemán y francés las he hecho yo: conviene que las revise un hablante nativo antes de presentarlas a clientes.

## Publicar en GitHub Pages
1. Crea un repositorio en GitHub y sube el contenido de esta carpeta (que `index.html` quede en la raíz):
   ```
   git init
   git add .
   git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/TU-REPO.git
   git push -u origin main
   ```
2. En GitHub: *Settings → Pages → Deploy from a branch → main / (root)*.
3. La web quedará en `https://TU-USUARIO.github.io/TU-REPO/`.
