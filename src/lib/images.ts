// Most content images in Sanity came from the old site and are smaller than the space they fill,
// so re-encoding them at Next's default quality (75) visibly softens them further.
// Use this for those images; large originals (hero slides, page headers) stay at 75.
// Every value used must be listed in next.config `images.qualities`.
export const DETAIL_QUALITY = 90;

/**
 * Width ÷ height of a Sanity image, read from its URL (…/abc123-856x460.webp → 1.86).
 * Most of the site's images have text designed into them ("WEB DEVELOPMENT", "SEO"),
 * so a frame of any other shape with object-cover cuts that text off. Frames use this
 * as their CSS aspect-ratio so the whole image always shows, whatever size is uploaded.
 * Returns undefined for non-Sanity images; the frame's own aspect class then applies.
 */
export function imageAspect(src?: string | null): number | undefined {
  const m = src?.match(/-(\d+)x(\d+)\.[a-z]+(?:\?|$)/i);
  if (!m) return undefined;
  const ratio = Number(m[1]) / Number(m[2]);
  return Number.isFinite(ratio) && ratio > 0 ? ratio : undefined;
}
