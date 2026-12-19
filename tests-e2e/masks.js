// The Phaser/three.js canvases animate on their own and sit behind most DOM panels, so they are hidden
// (not masked: a mask would cover the DOM drawn on top) while a DOM screen is captured.
// Canvas parity is checked by state in flows.spec.js (spec amendment 4).
export const SCREENSHOT_CSS = 'canvas { visibility: hidden !important; }';
export const masks = () => [];
