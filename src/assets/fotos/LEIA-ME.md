# Fotografias do site

Coloque aqui as fotografias (JPG, PNG, WebP ou AVIF). O site otimiza-as
automaticamente (tamanhos e formato) ao compilar.

- `capa.jpg` (ou .jpeg/.png/.webp) — fundo da página inicial. Idealmente
  horizontal, com pelo menos 1600 px de largura.
- `destaque.jpg` — mostrada inteira ao lado do título da capa.
- `menus/` — fotografias dos menus (campo `foto` em `src/data/catalogo.json`).
- Todas as outras imagens aparecem na secção "Galeria", por ordem alfabética
  do nome do ficheiro (ex.: `01-frango.jpg`, `02-balcao.jpg`).

A descrição de cada fotografia (texto alternativo, importante para
acessibilidade e SEO) define-se em `src/data/fotos.json`:

    { "01-frango.jpg": { "pt": "Frango assado", "en": "Barbecued chicken" } }

Use apenas fotografias próprias ou com autorização do autor.
