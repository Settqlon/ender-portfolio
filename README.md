# Portafolio de Ender Colmenares (`Settqlon`)

Página web personal minimalista con estética Linux en modo oscuro (HTML, CSS y JS puros), con ilustraciones SVG animadas de Tux y 4 proyectos reales incluidos en el mismo repositorio.

## Contenido del repositorio

- `index.html`, `styles.css`, `app.js`, `config.js` — Portafolio interactivo con 4 vistas (`inicio`, `conocimientos`, `proyectos`, `contacto`), visor de código integrado y barra de terminal opcional.
- `projects/desk-manager/` — App de escritorio en **Python + Tkinter + SQLite** con pruebas unitarias.
- `projects/pulse-api/` — **API REST** en Python + SQLite con **Dockerfile** y **Docker Compose**.
- `projects/sys-scan/` — Utilidad CLI para Linux en **C + C++17 + Makefile**.
- `projects/service-hub/` — Sonda HTTP en **Java 11+** y panel web interactivo en **JavaScript**.

## Vista local

```bash
python3 -m http.server 4173
```

## Subir a GitHub (`Settqlon`) y activar GitHub Pages

```bash
gh auth login -h github.com
gh repo create Settqlon/ender-portfolio --public --source=. --remote=origin --push
```

Luego en GitHub: **Settings → Pages → Deploy from a branch** (`main` / `/ (root)`).
