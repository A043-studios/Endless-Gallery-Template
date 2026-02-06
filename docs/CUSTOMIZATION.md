# Customization Guide

Learn how to customize the Endless Gallery to match your design needs.

---

## Table of Contents

- [Quick Customization](#quick-customization)
- [Theming](#theming)
- [Layout Customization](#layout-customization)
- [Adding Your Own Media](#adding-your-own-media)
- [Advanced Customization](#advanced-customization)
- [Examples](#examples)

---

## Quick Customization

The fastest way to customize the gallery is through CSS variables and configuration.

### 1. Change Colors

Edit `css/theme.css`:

```css
:root {
  --gallery-bg: #1a1a1a;              /* Background color */
  --gallery-text-color: #ffffff;       /* Text color */
  --gallery-item-opacity: 0.95;        /* Item opacity */
}
```

### 2. Adjust Layout

Edit `js/config.js`:

```javascript
const GALLERY_CONFIG = {
  columns: 6,           // More columns
  columnWidth: 240,     // Smaller tiles
  gap: 12,              // Tighter spacing
};
```

### 3. Change Scroll Behavior

```javascript
const GALLERY_CONFIG = {
  scrollSensitivity: 1.5,  // Faster scrolling
  smoothScroll: true,       // Smooth animations
};
```

---

## Theming

### Using Built-in Themes

Apply a theme by adding a class to the `<body>` element:

```html
<!-- Light theme -->
<body class="gallery-theme-light">

<!-- Minimal theme -->
<body class="gallery-theme-minimal">

<!-- High contrast theme -->
<body class="gallery-theme-high-contrast">
```

### Creating Custom Themes

Create your own theme in `css/theme.css`:

```css
.my-custom-theme {
  --gallery-bg: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  --gallery-border-radius: 12px;
  --gallery-item-opacity: 0.85;
  --gallery-item-opacity-hover: 1.0;
  --gallery-transition-duration: 500ms;
}
```

Then apply it:

```html
<body class="my-custom-theme">
```

### Dark/Light Mode Toggle

Add a theme switcher:

```html
<button id="theme-toggle">Toggle Theme</button>

<script>
  const toggle = document.getElementById('theme-toggle');
  toggle.addEventListener('click', () => {
    document.body.classList.toggle('gallery-theme-light');
  });
</script>
```

---

## Layout Customization

### Responsive Columns

Customize breakpoints in `js/config.js`:

```javascript
responsive: {
  enabled: true,
  breakpoints: [
    { maxWidth: 480, columns: 1 },    // Phone
    { maxWidth: 768, columns: 2 },    // Tablet portrait
    { maxWidth: 1024, columns: 3 },   // Tablet landscape
    { maxWidth: 1440, columns: 4 },   // Laptop
    { maxWidth: 1920, columns: 5 },   // Desktop
    { maxWidth: Infinity, columns: 7 } // Large desktop
  ]
}
```

### Fixed Aspect Ratios

Modify the `getAspectRatio` method in `gallery.js`:

```javascript
getAspectRatio(seed) {
  // Always return square aspect ratio
  return 1.0;
  
  // Or use a specific range
  const rand = this.seededRandom(seed);
  return 0.8 + rand * 0.4; // Range: 0.8 to 1.2
}
```

### Custom Grid Patterns

Create different column widths:

```javascript
// In gallery.js, modify calculateLayout()
calculateLayout() {
  // Alternating column widths
  const widths = [280, 320, 280, 320, 280];
  // ... implement custom logic
}
```

---

## Adding Your Own Media

### Method 1: Update Media Manifest

Edit `js/media-manifest.js`:

```javascript
const MEDIA_ITEMS = [
  {
    id: "my-image-1",
    src: "path/to/my-image.jpg",
    type: "image",
    alt: "My beautiful image",
    aspectRatio: 1.5
  },
  {
    id: "my-video-1",
    src: "path/to/my-video.mp4",
    type: "video",
    poster: "path/to/poster.jpg",
    aspectRatio: 1.0
  }
];
```

### Method 2: Load from JSON

Create `media.json`:

```json
[
  {
    "id": "img1",
    "src": "images/photo1.jpg",
    "type": "image",
    "aspectRatio": 1.5
  }
]
```

Load it in `index.html`:

```javascript
fetch('media.json')
  .then(res => res.json())
  .then(mediaItems => {
    const gallery = new EndlessGallery(container, mediaItems, GALLERY_CONFIG);
  });
```

### Method 3: Dynamic Loading from API

```javascript
async function loadGallery() {
  const response = await fetch('https://api.example.com/media');
  const mediaItems = await response.json();
  
  // Transform API data to gallery format
  const formattedItems = mediaItems.map(item => ({
    id: item.id,
    src: item.url,
    type: item.type,
    aspectRatio: item.width / item.height
  }));
  
  const gallery = new EndlessGallery(container, formattedItems, GALLERY_CONFIG);
}
```

---

## Advanced Customization

### Custom Loading Animation

Replace the loading screen in `index.html`:

```html
<div id="loading-screen">
  <div class="custom-loader">
    <!-- Your custom loader -->
  </div>
</div>
```

### Custom Tile Rendering

Extend the `EndlessGallery` class:

```javascript
class CustomGallery extends EndlessGallery {
  createTileElement(tile) {
    const element = super.createTileElement(tile);
    
    // Add custom overlay
    const overlay = document.createElement('div');
    overlay.className = 'custom-overlay';
    overlay.innerHTML = `<span>${tile.media.id}</span>`;
    element.appendChild(overlay);
    
    return element;
  }
}
```

### Add Click Handlers

```javascript
class InteractiveGallery extends EndlessGallery {
  createTileElement(tile) {
    const element = super.createTileElement(tile);
    
    element.addEventListener('click', () => {
      console.log('Clicked:', tile.media);
      // Open lightbox, navigate, etc.
    });
    
    return element;
  }
}
```

---

## Examples

### Example 1: Masonry Layout

```javascript
// Disable fixed column widths
getAspectRatio(seed) {
  const rand = this.seededRandom(seed);
  return 0.5 + rand * 1.5; // Wide range of aspect ratios
}
```

### Example 2: Uniform Grid

```javascript
// All items same size
getAspectRatio(seed) {
  return 1.0; // Perfect squares
}
```

```css
.gallery-media {
  object-fit: cover; /* Crop to fit */
}
```

### Example 3: Lightbox Integration

```javascript
class LightboxGallery extends EndlessGallery {
  createTileElement(tile) {
    const element = super.createTileElement(tile);
    
    element.style.cursor = 'pointer';
    element.addEventListener('click', () => {
      this.openLightbox(tile.media);
    });
    
    return element;
  }
  
  openLightbox(media) {
    // Your lightbox implementation
    console.log('Open lightbox for:', media.src);
  }
}
```

### Example 4: Filtered Gallery

```javascript
// Filter by type
const imageOnly = MEDIA_ITEMS.filter(item => item.type === 'image');
const gallery = new EndlessGallery(container, imageOnly, GALLERY_CONFIG);

// Filter by tag
const tagged = MEDIA_ITEMS.filter(item => item.tags?.includes('nature'));
```

---

## Tips

1. **Test on Multiple Devices** - Always test responsive behavior
2. **Optimize Images** - Use WebP format and multiple sizes
3. **Keep It Simple** - Don't over-customize, maintain performance
4. **Use CSS Variables** - Easier to maintain than hardcoded values
5. **Version Control** - Keep track of your customizations

