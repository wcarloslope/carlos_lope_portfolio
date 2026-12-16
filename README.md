# Carlos Lope — Portfolio

Web estática (HTML + CSS + JavaScript, sin dependencias ni compilación). Funciona abriendo `index.html` o publicada en GitHub Pages.

## Estructura
```
index.html        estructura general (cabecera, portada, About me)
css/styles.css    estilos (colores en las primeras líneas: --bg, --ink)
js/data.js        CONTENIDO: proyectos, textos EN/ES, palabras clave, fotos, posiciones
js/main.js        genera páginas, galerías, carrusel y la portada con títulos que se mueven
assets/img/       fotos
```

## Cómo se navega
- **Portada:** títulos de proyecto en movimiento; clic abre el proyecto.
- **Menú de abajo:** About me, Objects, Modeling, Graphic (galerías en blanco y negro).
- **Proyecto:** `back` (a su galería) y `next` (siguiente proyecto). Las palabras clave subrayadas abren la lista de proyectos que la comparten.
- Cada vista tiene su propia dirección (`#nara-table`, `#objects`, `#tag-mdf`…), así que se pueden compartir enlaces directos.

## Pendiente: fotos del carrusel de 日本 photobook
Añade estas dos fotos en `assets/img/` (JPG, ~1600 px de ancho):
- `japan-carousel-2.jpg`
- `japan-carousel-3.jpg`

Si no son 3:2, cambia su proporción (ancho/alto) en el campo `car` del proyecto en `js/data.js`.

## Editar contenido
Todo está en `js/data.js`: textos, `tags`, `cover` (foto de la galería), `images`/`layout` (composición de fotos) y `LANDING` (nombre en la portada).
En las galerías horizontales, `coverPos` (encuadre, p. ej. `"6.5% 50%"`) y `coverAr` (proporción ancho/alto) ajustan cómo se recorta la foto de cada proyecto.

## Texto en español oculto
Ahora mismo el español está oculto pero conserva su hueco. Para mostrarlo, quita la clase `hide-es` de la etiqueta `<body>` en `index.html`.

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
