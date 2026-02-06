/**
 * Endless Gallery Configuration
 * 
 * Customize these settings to match your needs.
 * All values can be modified without touching the core gallery code.
 */

const GALLERY_CONFIG = {
  // ========================================
  // LAYOUT SETTINGS
  // ========================================
  
  /**
   * Number of columns in the gallery grid
   * Adjust based on your design needs
   * @type {number}
   */
  columns: 5,
  
  /**
   * Width of each column in pixels
   * @type {number}
   */
  columnWidth: 280,
  
  /**
   * Gap between gallery items in pixels
   * @type {number}
   */
  gap: 18,
  
  /**
   * Responsive breakpoints
   * Automatically adjust columns based on screen width
   * @type {Object}
   */
  responsive: {
    enabled: true,
    breakpoints: [
      { maxWidth: 640, columns: 1 },   // Mobile
      { maxWidth: 1024, columns: 3 },  // Tablet
      { maxWidth: 1440, columns: 4 },  // Small desktop
      { maxWidth: 1920, columns: 5 },  // Desktop
      { maxWidth: Infinity, columns: 6 } // Large desktop
    ]
  },
  
  // ========================================
  // SCROLLING BEHAVIOR
  // ========================================
  
  /**
   * Scroll sensitivity multiplier
   * Higher = faster scrolling
   * @type {number}
   */
  scrollSensitivity: 1.0,

  /**
   * Enable smooth scrolling animations
   * @type {boolean}
   */
  smoothScroll: true,

  /**
   * Momentum scrolling friction (0-1)
   * Higher = less friction, longer momentum
   * @type {number}
   */
  friction: 0.95,

  /**
   * Minimum velocity to continue momentum
   * Lower = longer momentum tail
   * @type {number}
   */
  minVelocity: 0.5,

  /**
   * Respect user's reduced motion preference
   * @type {boolean}
   */
  respectReducedMotion: true,
  
  // ========================================
  // LOADING & PERFORMANCE
  // ========================================
  
  /**
   * Number of images to preload ahead
   * Higher = more preloading, more memory usage
   * @type {number}
   */
  preloadCount: 20,
  
  /**
   * Distance from viewport to start lazy loading (px)
   * @type {number}
   */
  lazyLoadThreshold: 500,
  
  /**
   * Extra pixels to render outside viewport
   * Prevents pop-in during fast scrolling
   * @type {number}
   */
  renderBuffer: 2000,
  
  /**
   * Maximum scroll velocity multiplier for buffer
   * @type {number}
   */
  maxVelocity: 4,
  
  /**
   * Number of tiles per segment (for infinite scroll)
   * @type {number}
   */
  tilesPerSegment: 8,
  
  // ========================================
  // MEDIA SETTINGS
  // ========================================
  
  /**
   * Path to media folder (relative to index.html)
   * @type {string}
   */
  mediaPath: './media/',
  
  /**
   * Use optimized responsive images (srcset)
   * @type {boolean}
   */
  useOptimizedImages: true,
  
  /**
   * Image sizes for srcset (widths in pixels)
   * @type {number[]}
   */
  imageSizes: [280, 560, 840],
  
  /**
   * Video settings
   * @type {Object}
   */
  video: {
    autoplay: true,
    muted: true,
    loop: true,
    playInView: true,  // Only play when in viewport
    pauseOutOfView: true
  },
  
  // ========================================
  // ACCESSIBILITY
  // ========================================
  
  /**
   * Enable keyboard navigation
   * @type {boolean}
   */
  keyboardNavigation: true,
  
  /**
   * Keyboard scroll speed (pixels per keypress)
   * @type {number}
   */
  keyboardScrollSpeed: 100,
  
  /**
   * Enable debug mode (press 'D' to toggle)
   * Shows tile boundaries and loading states
   * @type {boolean}
   */
  debugMode: false
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = GALLERY_CONFIG;
}

