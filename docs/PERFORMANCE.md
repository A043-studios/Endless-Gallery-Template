# Performance Optimization Guide

Tips and best practices for optimal gallery performance.

---

## Table of Contents

- [Image Optimization](#image-optimization)
- [Configuration Tuning](#configuration-tuning)
- [Browser Performance](#browser-performance)
- [Network Optimization](#network-optimization)
- [Monitoring Performance](#monitoring-performance)
- [Troubleshooting](#troubleshooting)

---

## Image Optimization

### 1. Use WebP Format

WebP provides 25-35% better compression than JPEG/PNG:

```bash
# Convert images to WebP
cwebp input.jpg -q 80 -o output.webp
```

### 2. Generate Multiple Sizes

Create responsive images for different screen sizes:

```bash
# Generate 280w, 560w, 840w versions
cwebp input.jpg -q 80 -resize 280 0 -o image-280w.webp
cwebp input.jpg -q 80 -resize 560 0 -o image-560w.webp
cwebp input.jpg -q 80 -resize 840 0 -o image-840w.webp
```

### 3. Create Thumbnails

Generate base64 thumbnails for instant display:

```javascript
// Use a tool like sharp (Node.js)
const sharp = require('sharp');

sharp('input.jpg')
  .resize(20, 20)
  .webp({ quality: 20 })
  .toBuffer()
  .then(buffer => {
    const base64 = buffer.toString('base64');
    console.log(`data:image/webp;base64,${base64}`);
  });
```

### 4. Optimize File Sizes

**Recommended sizes:**
- Thumbnails: < 1KB (base64)
- 280w: 20-50KB
- 560w: 50-150KB
- 840w: 100-300KB

**Tools:**
- [Squoosh](https://squoosh.app/) - Online image optimizer
- [ImageOptim](https://imageoptim.com/) - Mac app
- [TinyPNG](https://tinypng.com/) - Online PNG/JPEG optimizer

---

## Configuration Tuning

### Adjust for Performance

```javascript
const GALLERY_CONFIG = {
  // Reduce for better performance
  preloadCount: 15,           // Default: 20
  renderBuffer: 1500,         // Default: 2000
  lazyLoadThreshold: 300,     // Default: 500
  
  // Increase for smoother experience
  tilesPerSegment: 10,        // Default: 8
};
```

### Mobile Optimization

```javascript
// Detect mobile and adjust config
const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

if (isMobile) {
  GALLERY_CONFIG.preloadCount = 10;
  GALLERY_CONFIG.renderBuffer = 1000;
  GALLERY_CONFIG.columns = 2;
}
```

### Reduce Motion

```javascript
// Respect user preferences
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (prefersReducedMotion) {
  GALLERY_CONFIG.smoothScroll = false;
}
```

---

## Browser Performance

### 1. Use CSS Containment

Already implemented in `gallery.css`:

```css
.gallery-tile {
  contain: layout style paint;
  content-visibility: auto;
}
```

### 2. Enable GPU Acceleration

```css
.gallery-tile,
.gallery-media {
  transform: translateZ(0);
  will-change: transform;
}
```

### 3. Optimize Repaints

Avoid triggering layout recalculations:

```javascript
// ❌ Bad - triggers layout
element.style.width = '100px';
element.style.height = '100px';

// ✅ Good - use transform
element.style.transform = 'scale(1.2)';
```

### 4. Debounce Expensive Operations

```javascript
// Resize handler is already debounced
window.addEventListener('resize', debounce(() => {
  gallery.handleResize();
}, 250));
```

---

## Network Optimization

### 1. Use CDN

Host media on a CDN for faster loading:

```javascript
const GALLERY_CONFIG = {
  mediaPath: 'https://cdn.example.com/gallery/'
};
```

### 2. Enable HTTP/2

HTTP/2 allows parallel downloads. Ensure your server supports it.

### 3. Implement Service Worker

Cache media for offline access:

```javascript
// sw.js
self.addEventListener('fetch', (event) => {
  if (event.request.url.includes('/media/')) {
    event.respondWith(
      caches.match(event.request).then(response => {
        return response || fetch(event.request);
      })
    );
  }
});
```

### 4. Lazy Load Videos

Videos are only loaded when in viewport (already implemented):

```javascript
if (this.config.video.playInView) {
  // Only load when visible
  this.intersectionObserver.observe(videoElement);
}
```

---

## Monitoring Performance

### 1. Use Debug Mode

Press `D` to toggle debug overlay showing:
- Visible tiles count
- Loaded images count
- Scroll position
- Velocity
- Viewport size

### 2. Browser DevTools

**Performance Tab:**
```javascript
// Start recording
performance.mark('gallery-start');

// ... gallery operations ...

// End recording
performance.mark('gallery-end');
performance.measure('gallery-init', 'gallery-start', 'gallery-end');
```

**Memory Tab:**
Monitor memory usage to detect leaks.

### 3. Lighthouse Audit

Run Lighthouse in Chrome DevTools:
- Performance score
- Accessibility score
- Best practices
- SEO

### 4. Custom Metrics

```javascript
// Track loading time
const startTime = performance.now();

gallery.addEventListener('load', () => {
  const loadTime = performance.now() - startTime;
  console.log(`Gallery loaded in ${loadTime}ms`);
});
```

---

## Troubleshooting

### Issue: Slow Scrolling

**Solutions:**
1. Reduce `renderBuffer` in config
2. Decrease `preloadCount`
3. Optimize image sizes
4. Check for memory leaks

### Issue: Images Not Loading

**Solutions:**
1. Check `mediaPath` in config
2. Verify file paths in media manifest
3. Check browser console for errors
4. Ensure CORS headers if using CDN

### Issue: High Memory Usage

**Solutions:**
1. Reduce `renderBuffer`
2. Implement image unloading for far-away tiles
3. Use smaller image sizes
4. Clear cache periodically

### Issue: Janky Animations

**Solutions:**
1. Enable GPU acceleration
2. Reduce motion on low-end devices
3. Use `will-change` sparingly
4. Avoid layout thrashing

---

## Performance Checklist

- [ ] Images optimized (WebP, multiple sizes)
- [ ] Thumbnails generated (< 1KB each)
- [ ] Config tuned for target devices
- [ ] CSS containment enabled
- [ ] GPU acceleration active
- [ ] Reduced motion supported
- [ ] CDN configured (if applicable)
- [ ] Service worker implemented (optional)
- [ ] Performance monitored
- [ ] Tested on mobile devices
- [ ] Lighthouse score > 90

---

## Benchmarks

**Target Performance:**
- Initial load: < 2 seconds
- Time to interactive: < 3 seconds
- Scroll FPS: 60fps
- Memory usage: < 200MB
- Lighthouse score: > 90

**Test on:**
- Desktop (Chrome, Firefox, Safari)
- Mobile (iOS Safari, Chrome Android)
- Slow 3G network
- Low-end devices

