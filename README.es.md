# Skill open source de Claude Code para convertir un artículo en vídeo, hecha con HyperFrames

[English](README.md) · **Español** · [Português](README.pt-BR.md) · [Deutsch](README.de.md) · [日本語](README.ja.md)

Skill open source de Claude Code que convierte un artículo de blog en un vídeo. Lee el artículo desde una URL o un archivo Markdown, comprueba que cada cita y cada número del vídeo estén en el texto y genera un MP4 con HyperFrames, con voz local opcional. Gratis y con licencia MIT.

![Vídeo hecho a partir de un artículo sobre los años bisiestos: título, dato clave, lista y cita](docs/example.gif)

Es el [artículo de ejemplo](skills/blog-to-video/examples/leap-years) de este repo, convertido en vídeo con la skill.

## Empezar

1. Instala la skill:

   ```bash
   npx skills add PalmerFly/hyperframes-blog-to-video-skill
   ```

   O dentro de Claude Code:

   ```
   /plugin marketplace add PalmerFly/hyperframes-blog-to-video-skill
   /plugin install blog-to-video@hyperframes-blog-to-video-skill
   ```

2. Ten instalados Node 22 o superior y `ffmpeg`.
3. Pídeselo a Claude Code:

   ```
   Convierte este artículo en un vídeo: https://example.com/mi-articulo
   ```

Claude escribe un guion, tú lo apruebas y genera el vídeo.

## Qué puedes hacer

- **Resumen para LinkedIn o X:** las ideas principales en menos de un minuto.
- **Vídeo vertical para Shorts, Reels o TikTok:** el mismo artículo en 9:16.
- **Vídeo para el propio artículo:** para quien prefiere verlo.
- **Newsletter o novedades de producto:** sirve cualquier texto en Markdown.

## Cómo funciona

1. **Lee.** Guarda el texto y las imágenes del artículo, sin menús ni anuncios.
2. **Escribe.** Claude prepara de 5 a 9 escenas solo con lo que dice el artículo: títulos, ideas clave, citas, números, listas e imágenes.
3. **Comprueba.** Se detiene si una cita no es literal o un número no está en el artículo.
4. **Genera el vídeo.** HyperFrames crea el MP4 en tu ordenador.

Todas las opciones están en [SKILL.md](skills/blog-to-video/SKILL.md) (en inglés).

## Preguntas frecuentes

### ¿Cómo convierto un artículo en vídeo con Claude Code?

Instala esta skill y dale a Claude el enlace del artículo. Claude escribe el guion, tú lo apruebas y genera un MP4.

### ¿Es gratis?

Sí. La skill tiene licencia MIT, y HyperFrames y ffmpeg son open source. Solo necesitas tu plan de Claude Code.

### ¿Puede leer el artículo en voz alta?

Sí, con Kokoro, un modelo de voz que funciona en tu ordenador. Necesita Python. Para español, usa la voz `ef_dora`. Sin voz, el vídeo es mudo.

### ¿En qué idiomas funciona?

El texto en pantalla puede estar en el idioma de tu artículo. Hemos probado la voz en inglés, español y portugués.

### ¿Puede inventarse algo?

Las citas y los números se comparan con el artículo. El resto de frases no, así que lee el guion antes de aprobarlo.

### ¿Puedo usar un artículo que no es mío?

Solo con permiso. La skill cita al autor en la última escena.

## Licencia

MIT. HyperFrames es Apache 2.0, de HeyGen. Este proyecto no está afiliado a HeyGen ni a Anthropic.
