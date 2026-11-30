---
name: frontend-styles
description: Project CSS rules (plain CSS, BEM, one block per index.css, CSS variables for colors and sizes). Use before writing or editing any .css file or className in the frontend.
---

# Frontend styles

- Plain `.css` files only. No CSS Modules (`.module.css`), no CSS-in-JS.
- Class names follow BEM: `block`, `block__element`, `block--modifier`, `block__element--modifier`. Lowercase kebab-case words.
- Each `index.css` defines exactly one block, named after its folder in kebab-case: `Title` → `title`, `NavLink` → `nav-link`, `HomePage` → `home-page`.
- A component uses only its own block's classes. It never styles another component's elements. Spacing between children belongs to the parent's block (`gap`), not to the children.
- Style by class only: no element selectors (`.home-page h1`), no IDs, no nesting deeper than one class.
- Global styles (reset, `body` font and color) live only in `frontend/src/index.css` and `frontend/src/reset.css`.
- Colors, radii, shadows, page widths and the font family are CSS variables defined in `:root` in `frontend/src/index.css` (`--color-*`, `--radius-*`, `--shadow-*`, `--page-width*`, `--font-family`). Component CSS uses `var(...)`, never raw hex/rgb values; add a new variable there when a new color is needed.
