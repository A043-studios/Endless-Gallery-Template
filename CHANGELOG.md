# Changelog

All notable changes to the Endless Gallery template.

---

## [1.2.0] - 2026-02-06

### 🐛 Fixed
- **Horizontal Tile Overlap** — Removed CSS `transform: translateZ(0)` from `.gallery-tile` that conflicted with JS-controlled `translate3d` positioning. Tiles now use only JS transforms; GPU acceleration is on `.gallery-media` only.
- **Vertical Tile Overlap** — Fixed off-by-one bug in `getSegmentYOffset()` for negative segments. The loop was immediately exiting for `segmentIndex = -1`, returning 0 instead of the correct negative offset. Rewrote to match the React original with explicit positive/negative branches.
- **Debug Border Affecting Layout** — Changed debug visualization from `border` (affects box model) to `outline` (does not affect box model).
- **Image Drag Prevention** — Added `draggable="false"`, `-webkit-user-drag: none`, and `dragstart` event prevention so images can't be dragged out of the gallery.

### ✨ Added
- **Segment Height Cache** — `segmentHeightCache` Map for O(1) repeated lookups of segment heights (matching React implementation).
- **Column Sequence Cache** — Cached Fisher-Yates shuffled sequences per column to prevent duplicate media items.
- **Horizontal Overlap Assertions** — Debug mode now verifies `colRight(i) + gap ≤ colLeft(i+1)` with 0.5px tolerance.
- **Vertical Overlap Assertions** — Debug mode now verifies `lastTileBottom(seg N) + gap = firstTileTop(seg N+1)`.
- **Enhanced Debug Overlay** — Shows column X ranges and segment Y ranges for visual verification.
- **Usage Examples** — Added `examples/basic-usage.html` and `examples/custom-images.html` with real project images.

### 🔧 Changed
- **Single Source of Truth** — Renamed `colWidth` to `colSpacing` throughout; calculated once in `calculateLayout()` and used everywhere.
- **Explicit Box Sizing** — Added inline `box-sizing: border-box` to tile elements.
- **Improved Documentation** — Comprehensive README with configuration guide, FAQ, performance tips, and browser compatibility table.

---

## [1.1.0] - 2026-02-05

### ✨ Added
- **Mouse Drag Scrolling** — Gallery is now draggable with mouse (click and drag)
- **Momentum Scrolling** — Smooth physics-based momentum after drag/scroll ends
- **Friction Control** — Configurable friction for momentum (default: 0.95)
- **Cursor States** — Visual feedback with grab/grabbing cursors

### 🐛 Fixed
- **Debug Mode Toggle** — Now properly toggles on/off with 'D' key
- **Touch Momentum** — Touch gestures now support momentum scrolling
- **Wheel Momentum** — Mouse wheel scrolling now has momentum

### 🔧 Changed
- Added `friction` and `minVelocity` configuration options
- Mouse events attached to window for better drag tracking

---

## [1.0.0] - 2026-02-05

### Initial Release
- Infinite bi-directional scrolling
- Lazy loading with Intersection Observer
- Responsive layout with breakpoints
- Touch gesture support
- Keyboard navigation
- Virtual scrolling for performance
- Seeded random for consistent layouts
- CSS theming system
- MIT License

---

## Upgrade Guide

### From 1.1.0 to 1.2.0

No breaking changes. All fixes are automatic.

### From 1.0.0 to 1.1.0

No breaking changes. Optional new config options:

```javascript
friction: 0.95,      // Momentum friction (0-1)
minVelocity: 0.5,    // Min velocity to continue momentum
```

---

## Credits

Inspired by [a043.xyz](https://a043.xyz)
Built by **A+43 | Tim Gelzleichter**

