// Initialize Scribble on the page.
// Press P to toggle drawing mode.
console.log('[Scribble] Content script loaded');
try {
  createScribble();
  console.log('[Scribble] Initialized successfully');
} catch (e) {
  console.error('[Scribble] Failed to initialize:', e);
}
