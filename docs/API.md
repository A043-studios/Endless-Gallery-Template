# API Reference

Complete API documentation for the Endless Gallery.

---

## Table of Contents

- [EndlessGallery Class](#endlessgallery-class)
- [Configuration Options](#configuration-options)
- [Media Item Format](#media-item-format)
- [Methods](#methods)
- [Events](#events)
- [CSS Variables](#css-variables)

---

## EndlessGallery Class

### Constructor

```javascript
new EndlessGallery(container, mediaItems, config)
```

**Parameters:**

- `container` (HTMLElement) - The DOM element to render the gallery into
- `mediaItems` (Array) - Array of media item objects (see [Media Item Format](#media-item-format))
- `config` (Object) - Configuration object (see [Configuration Options](#configuration-options))

**Example:**

```javascript
const container = document.getElementById('gallery-container');
const gallery = new EndlessGallery(container, MEDIA_ITEMS, GALLERY_CONFIG);
```

---

## Configuration Options

All configuration options from `js/config.js`:

### Layout

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `columns` | number | `5` | Number of columns in the grid |
| `columnWidth` | number | `280` | Width of each column in pixels |
| `gap` | number | `18` | Gap between items in pixels |

### Responsive

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `responsive.enabled` | boolean | `true` | Enable responsive column adjustment |
| `responsive.breakpoints` | Array | See config | Array of breakpoint objects |

**Breakpoint Object:**
```javascript
{
  maxWidth: 1024,  // Maximum viewport width
  columns: 3       // Number of columns at this breakpoint
}
```

### Scrolling

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `scrollSensitivity` | number | `1.0` | Scroll speed multiplier |
| `smoothScroll` | boolean | `true` | Enable smooth scrolling |
| `respectReducedMotion` | boolean | `true` | Respect prefers-reduced-motion |

### Performance

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `preloadCount` | number | `20` | Number of images to preload |
| `lazyLoadThreshold` | number | `500` | Distance from viewport to start loading (px) |
| `renderBuffer` | number | `2000` | Extra pixels to render outside viewport |
| `maxVelocity` | number | `4` | Max scroll velocity multiplier |
| `tilesPerSegment` | number | `8` | Tiles per infinite scroll segment |

### Media

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `mediaPath` | string | `'../public/'` | Path to media folder |
| `useOptimizedImages` | boolean | `true` | Use responsive srcset |
| `imageSizes` | Array | `[280, 560, 840]` | Image sizes for srcset |

### Video

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `video.autoplay` | boolean | `true` | Autoplay videos |
| `video.muted` | boolean | `true` | Mute videos |
| `video.loop` | boolean | `true` | Loop videos |
| `video.playInView` | boolean | `true` | Only play when in viewport |
| `video.pauseOutOfView` | boolean | `true` | Pause when out of viewport |

### Accessibility

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `keyboardNavigation` | boolean | `true` | Enable keyboard navigation |
| `keyboardScrollSpeed` | number | `100` | Pixels per arrow key press |
| `debugMode` | boolean | `false` | Enable debug overlay |

---

## Media Item Format

Each media item in the `mediaItems` array should follow this format:

### Image Item

```javascript
{
  id: "unique-id",                    // Required: Unique identifier
  src: "path/to/image.jpg",           // Required: Path to image
  type: "image",                      // Required: 'image' or 'video'
  alt: "Description",                 // Optional: Alt text for accessibility
  thumbnail: "data:image/...",        // Optional: Base64 thumbnail
  srcset: "path-280w.webp 280w, ...", // Optional: Responsive sources
  aspectRatio: 1.5                    // Optional: Aspect ratio hint
}
```

### Video Item

```javascript
{
  id: "unique-id",                    // Required: Unique identifier
  src: "path/to/video.mp4",           // Required: Path to video
  type: "video",                      // Required: 'image' or 'video'
  poster: "path/to/poster.jpg",       // Optional: Video poster image
  aspectRatio: 1.0                    // Optional: Aspect ratio hint
}
```

---

## Methods

### Public Methods

#### `render()`

Manually trigger a re-render of the gallery.

```javascript
gallery.render();
```

#### `destroy()`

Clean up and remove the gallery.

```javascript
gallery.destroy();
```

---

## Events

The gallery doesn't emit custom events, but you can listen to standard DOM events:

```javascript
container.addEventListener('wheel', (e) => {
  console.log('User scrolled');
});

container.addEventListener('touchmove', (e) => {
  console.log('User swiped');
});
```

---

## CSS Variables

Customize the gallery appearance using CSS custom properties:

| Variable | Default | Description |
|----------|---------|-------------|
| `--gallery-bg` | `#000000` | Background color |
| `--gallery-text-color` | `rgba(255,255,255,0.5)` | Text color for overlays |
| `--gallery-focus-color` | `rgba(255,255,255,0.3)` | Focus outline color |
| `--gallery-loading-bg` | `#1a1a1a` | Loading background |
| `--gallery-gap` | `18px` | Gap between items |
| `--gallery-border-radius` | `4px` | Border radius for media |
| `--gallery-item-opacity` | `0.9` | Default item opacity |
| `--gallery-item-opacity-hover` | `1.0` | Hover item opacity |
| `--gallery-transition-duration` | `300ms` | Transition duration |

**Example:**

```css
:root {
  --gallery-bg: #1a1a1a;
  --gallery-item-opacity: 0.95;
}
```

---

## Advanced Usage

### Custom Media Loading

```javascript
class CustomGallery extends EndlessGallery {
  loadMedia(element) {
    // Custom loading logic
    super.loadMedia(element);
    console.log('Loaded:', element.dataset.src);
  }
}
```

### Dynamic Configuration

```javascript
// Update configuration at runtime
gallery.config.columns = 6;
gallery.calculateLayout();
gallery.render();
```

### Access Internal State

```javascript
// Debug information
console.log('Scroll position:', gallery.scroll);
console.log('Velocity:', gallery.velocity);
console.log('Visible tiles:', gallery.visibleTiles.size);
console.log('Loaded images:', gallery.loadedImages.size);
```

