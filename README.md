# Endless Gallery Template

A lightweight, standalone infinite scrolling gallery inspired by [a043.xyz](https://a043.xyz).
Built with **vanilla JavaScript** — no frameworks, no build step, zero dependencies.

![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)
![Vanilla JS](https://img.shields.io/badge/Vanilla-JavaScript-F7DF1E?logo=javascript&logoColor=000)
![Zero Dependencies](https://img.shields.io/badge/Dependencies-0-brightgreen)

> **A+43 | Tim Gelzleichter** — Creative Direction & Development

---

## 📸 Demo

![Endless Gallery Preview](preview.png)

**[→ Live Demo](https://a043.xyz)** · Scroll in any direction. Drag to explore. It never ends.

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| **🔄 Infinite Scrolling** | Seamless bi-directional scrolling — horizontal + vertical, no boundaries |
| **🖱️ Mouse Drag** | Click and drag to navigate; cursor changes to grab/grabbing |
| **💨 Momentum Scrolling** | Physics-based inertia with configurable friction (0.95 default) |
| **⚡ Lazy Loading** | Intersection Observer–based loading with base64 thumbnail placeholders |
| **📱 Responsive** | Auto-adjusts columns per breakpoint (1–6 columns) |
| **🎬 Video Support** | Autoplay muted videos, pause when out of viewport |
| **♿ Accessible** | ARIA labels, keyboard navigation, `prefers-reduced-motion` support |
| **🎨 Themeable** | CSS custom properties for colors, spacing, opacity, transitions |
| **🚀 60fps Rendering** | Virtual scrolling, GPU-accelerated transforms, CSS containment |
| **📦 Zero Dependencies** | Pure vanilla JS — drop into any project, no build step |
| **🐛 Debug Mode** | Press `D` to toggle: tile outlines, column/segment ranges, overlap checks |

---

## 🚀 Installation

### Option 1: Clone

```bash
git clone https://github.com/A043-studios/Endless-Gallery-Template.git
cd Endless-Gallery-Template
```

### Option 2: Download

Download the ZIP from GitHub and extract it.

### Option 3: Copy into existing project

Copy the `endless-gallery-template/` folder into your project. No npm install needed.

---

## 🛠️ Local Development

The gallery is a static site — no build step required.

### Serve locally (recommended)

```bash
cd endless-gallery-template

# Python 3
python3 -m http.server 8000

# Node.js
npx serve .

# PHP
php -S localhost:8000
```

Then open **http://localhost:8000**

### Or just open the file

```bash
# macOS
open index.html

# Linux
xdg-open index.html

# Windows
start index.html
```

> **Note:** Some browsers restrict `file://` access for media loading. A local server is recommended.

---

## ⚙️ Configuration Guide

All settings live in **`js/config.js`** — no code changes needed.

### Layout

```javascript
columns: 5,           // Number of columns (overridden by responsive breakpoints)
columnWidth: 280,     // Width of each column in px
gap: 18,              // Gap between tiles in px
```

### Responsive Breakpoints

```javascript
responsive: {
  enabled: true,
  breakpoints: [
    { maxWidth: 640, columns: 1 },      // Mobile
    { maxWidth: 1024, columns: 3 },     // Tablet
    { maxWidth: 1440, columns: 4 },     // Small desktop
    { maxWidth: 1920, columns: 5 },     // Desktop
    { maxWidth: Infinity, columns: 6 }  // Ultra-wide
  ]
}
```

### Scrolling & Momentum

```javascript
scrollSensitivity: 1.0,   // Scroll speed multiplier
friction: 0.95,            // Momentum friction (0–1, higher = longer glide)
minVelocity: 0.5,          // Stop threshold for momentum
smoothScroll: true,         // Enable smooth animations
```

### Media

```javascript
mediaPath: '../public/',       // Base path for media files
useOptimizedImages: true,      // Use srcset for responsive images
imageSizes: [280, 560, 840],   // Available image widths
video: {
  autoplay: true,
  muted: true,
  loop: true,
  playInView: true,            // Only play when visible
  pauseOutOfView: true
}
```

### Performance

```javascript
preloadCount: 20,          // Images to preload ahead
lazyLoadThreshold: 500,    // px from viewport to start loading
renderBuffer: 2000,        // Extra px rendered outside viewport
tilesPerSegment: 8,         // Tiles per infinite scroll segment
```

### Debug

```javascript
debugMode: false,   // Set true to start with debug ON (or press D at runtime)
```

---

## 🎨 Customization

### CSS Theme Variables

Edit **`css/theme.css`** to change the look without touching JS:

```css
:root {
  --gallery-bg: #000000;                    /* Background */
  --gallery-text-color: rgba(255,255,255,0.5);
  --gallery-loading-bg: #1a1a1a;            /* Placeholder color */
  --gallery-border-radius: 4px;             /* Tile corner radius */
  --gallery-item-opacity: 0.9;              /* Default opacity */
  --gallery-item-opacity-hover: 1.0;        /* Hover opacity */
  --gallery-transition-duration: 300ms;     /* Hover transition */
  --gallery-gap: 18px;                      /* Visual gap (match config) */
}
```

### Built-in Themes

```html
<body>                                    <!-- Default dark theme -->
<body class="gallery-theme-light">        <!-- Light background -->
<body class="gallery-theme-minimal">      <!-- No transitions, no radius -->
<body class="gallery-theme-high-contrast"> <!-- Accessibility-focused -->
```

### Custom Theme Example

```css
.my-brand-theme {
  --gallery-bg: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  --gallery-border-radius: 12px;
  --gallery-item-opacity: 0.85;
  --gallery-transition-duration: 500ms;
}
```

```html
<body class="my-brand-theme">
```

See **`examples/custom-theme.html`** for a live theme switcher.

---

## 📁 Project Structure

```
endless-gallery-template/
├── index.html              # Main entry point
├── css/
│   ├── gallery.css         # Core gallery engine styles
│   └── theme.css           # Theme variables & built-in themes
├── js/
│   ├── gallery.js          # Gallery engine (~960 lines)
│   ├── config.js           # All configuration options
│   └── media-manifest.js   # Media items array
├── examples/
│   ├── basic-usage.html    # Minimal setup example
│   ├── custom-images.html  # Custom image set example
│   ├── custom-layout.html  # Square grid layout example
│   └── custom-theme.html   # Theme switcher example
├── docs/
│   ├── API.md              # Full API reference
│   ├── CUSTOMIZATION.md    # Customization deep-dive
│   └── PERFORMANCE.md      # Performance optimization guide
├── CHANGELOG.md            # Version history
├── LICENSE                 # MIT License
└── .gitignore
```

---

## 🖼️ Adding Your Own Media

### Step 1: Add images to your media folder

Place your images (JPG, PNG, WebP) and videos (MP4) in a folder accessible from the gallery.

### Step 2: Update the media manifest

Edit **`js/media-manifest.js`**:

```javascript
const MEDIA_ITEMS = [
  {
    id: "my-photo-1",
    src: "path/to/photo.jpg",
    type: "image",
    aspectRatio: 1.5    // height / width ratio hint
  },
  {
    id: "my-video-1",
    src: "path/to/video.mp4",
    type: "video",
    poster: "path/to/poster.webp",
    aspectRatio: 1.0
  }
];
```

### Step 3: Update the media path

In **`js/config.js`**:

```javascript
mediaPath: './my-media-folder/',
```

### Optional: Optimized images with srcset

For best performance, generate multiple sizes:

```javascript
{
  id: "my-photo-1",
  src: "uploads/my-photo.jpg",
  type: "image",
  srcset: "optimized/my-photo-280w.webp 280w, optimized/my-photo-560w.webp 560w",
  thumbnail: "data:image/webp;base64,...",  // Tiny base64 placeholder
  aspectRatio: 1.5
}
```

---

## ⚡ Performance Tips

1. **Use WebP format** — 25–35% smaller than JPEG at same quality
2. **Generate multiple sizes** — 280w, 560w, 840w for responsive `srcset`
3. **Create base64 thumbnails** — ~20×20px WebP encoded as data URI for instant placeholders
4. **Keep files small** — Target <100KB for 280w, <300KB for 840w
5. **Use a CDN** — Set `mediaPath` to your CDN URL for faster global delivery
6. **Tune `renderBuffer`** — Lower values (1000–1500) reduce memory on mobile
7. **Reduce `preloadCount`** on mobile — 10 instead of 20
8. **Enable HTTP/2** on your server — Parallel downloads for many small files
9. **Videos are lazy** — They only load/play when scrolled into view

---

## 🌐 Browser Compatibility

| Browser | Version | Status |
|---------|---------|--------|
| Chrome / Edge | 90+ | ✅ Full support |
| Firefox | 88+ | ✅ Full support |
| Safari | 14+ | ✅ Full support |
| iOS Safari | 14+ | ✅ Touch + momentum |
| Chrome Android | 90+ | ✅ Touch + momentum |
| Samsung Internet | 15+ | ✅ Full support |

**Required Web APIs:**
- Intersection Observer
- CSS Custom Properties
- CSS `contain` / `content-visibility`
- ES6+ (classes, arrow functions, template literals, Map/Set)
- `requestAnimationFrame`
- Touch Events

---

## ❓ FAQ / Common Pitfalls

### Images don't load

- Check that `mediaPath` in `config.js` points to the correct folder relative to `index.html`
- Verify file paths in `media-manifest.js` match your actual file names
- If using `file://` protocol, switch to a local HTTP server

### Gallery appears blank

- Open browser DevTools → Console for errors
- Ensure `MEDIA_ITEMS` array in `media-manifest.js` is not empty
- Check that `gallery.js`, `config.js`, and `media-manifest.js` are all loaded (check Network tab)

### Scrolling feels sluggish

- Reduce `renderBuffer` to `1000`–`1500`
- Reduce `preloadCount` to `10`
- Optimize image file sizes (use WebP, smaller dimensions)
- Check for browser extensions that may interfere

### Tiles overlap

- This was fixed in v1.2.0. Make sure you have the latest `gallery.js`
- Press `D` to enable debug mode — overlap assertions will log to console

### Videos don't autoplay

- Browsers require videos to be **muted** for autoplay. Ensure `video.muted: true` in config
- Some mobile browsers block autoplay entirely — this is expected behavior

### How do I change the number of columns?

- Edit `responsive.breakpoints` in `config.js` to set columns per viewport width
- Or set `responsive.enabled: false` and use the fixed `columns` value

### How do I add a lightbox / click handler?

- Extend the `EndlessGallery` class and override `createTileElement()`:

```javascript
class MyGallery extends EndlessGallery {
  createTileElement(tile) {
    const el = super.createTileElement(tile);
    el.addEventListener('click', () => openLightbox(tile.media));
    return el;
  }
}
```

### Can I use this with React / Vue / Svelte?

- Yes! The gallery is a standalone class. Mount it in a `useEffect` / `onMounted` hook:

```javascript
useEffect(() => {
  const gallery = new EndlessGallery(containerRef.current, items, config);
  return () => gallery.destroy();
}, []);
```

---

## 📚 Documentation

- **[API Reference](docs/API.md)** — Constructor, config options, methods, CSS variables
- **[Customization Guide](docs/CUSTOMIZATION.md)** — Themes, layouts, media loading, extensions
- **[Performance Guide](docs/PERFORMANCE.md)** — Image optimization, config tuning, monitoring

---

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.

---

## 🙏 Credits

Inspired by the gallery on **[a043.xyz](https://a043.xyz)**
Built by **A+43 | Tim Gelzleichter**
