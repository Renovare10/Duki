/**
 * Built-in library content (story bodies, English shelves and their glosses): about 1.5 MB of JS.
 * Loaded with a dynamic import so it is its own chunk, off the launch path (Dec 2026 speed work).
 * A returning reader's IndexedDB already holds every built-in row, so the app renders from there
 * and reconciles with this chunk in the background; only a first launch waits for it.
 */
export { CATALOG } from "./library";
export { EN_SAMPLES, EN_GLOSSES } from "./en-samples";
