/** Lens radius in CSS px; larger helps on flat skies / night gradients. */
export const LEVEL_LENS_RADIUS_PX = 82;

/** Unsplash CDN; fixed photo ids so titles match scene. */
export function unsplashCrop(photoId: string, w = 640, h = 480): string {
  return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${w}&h=${h}&q=85`;
}

/**
 * Resolve `public/` asset paths across dev + GitHub Pages.
 * Use relative path like `goofy/meme.svg` (no leading slash).
 */
export function publicAsset(path: string): string {
  const rel = path.replace(/^\/+/, '');
  const base = import.meta.env.BASE_URL ?? '/';
  const baseEndsWithSlash = base.endsWith('/');
  return baseEndsWithSlash ? `${base}${rel}` : `${base}/${rel}`;
}
