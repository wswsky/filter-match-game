/** Lens radius in CSS px; larger helps on flat skies / night gradients. */
export const LEVEL_LENS_RADIUS_PX = 82;

/** Unsplash CDN; fixed photo ids so titles match scene. */
export function unsplashCrop(photoId: string, w = 640, h = 480): string {
  return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${w}&h=${h}&q=85`;
}
