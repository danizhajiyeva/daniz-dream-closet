# Daniz's Dream Closet

**Every outfit tells a story.**

A personal portfolio for the SITE 1101 course, made with HTML, CSS, and
vanilla JavaScript. The site combines Daniz's personal introduction and
photographs with an illustrated fairytale entrance, an interactive wardrobe,
and project galleries.

## Pages

- **Home** (`index.html`): Daniz's introduction and profile photo, a fairytale
  castle entrance, and the interactive wardrobe.
- **About** (`about.html`): Daniz's personal story and profile photo.
- **Projects** (`projects.html`): Three projects with Daniz's descriptions,
  project photographs, interactive galleries, and YouTube video links:
  - Construction of Logic Gates
  - Hour of Code
  - Robotics

## Interactive features

- The Home page buttons open the wardrobe experience.
- Six illustrated fashion items reveal six personal stories.
- Each discovered story collects a heart. Discovering all six reveals the
  completion message and a confetti celebration.
- Project galleries have previous/next controls, photo counters, and an
  enlarged-photo lightbox. The lightbox can be closed with its close button or
  the Escape key.
- Animations respect the user's reduced-motion preference.

## Project structure

```text
.
├── .gitignore
├── index.html
├── about.html
├── projects.html
├── css/
│   └── style.css
├── js/
│   ├── gallery.js
│   └── script.js
└── images/
    ├── .gitkeep
    ├── daniz.photo2.jpg
    ├── project1-1.jpg
    ├── project1-2.jpg
    ├── project2-1.jpg
    ├── project2-2.jpg
    ├── project2-3.jpg
    ├── project3-1.jpg
    └── project3-2.jpg
```

The wardrobe and decorative illustrations use original inline SVG. `script.js`
controls the wardrobe, stories, hearts, and reward; `gallery.js` controls the
project galleries and lightbox. `style.css` contains the shared design,
responsive layouts, and animations.

## View locally

Open `index.html` in a browser. Use the navigation links to visit the About and
Projects pages. Google Fonts load when online; the stylesheet includes local
font fallbacks.
