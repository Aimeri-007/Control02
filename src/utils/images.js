export const FALLBACK_IMAGE = "https://placehold.co/600x400";

export function normalizeImages(images) {
  if (!Array.isArray(images)) return [FALLBACK_IMAGE];

  const cleaned = images
    .flatMap((item) => {
      if (typeof item !== "string") return [];
      const trimmed = item.trim();

      if (trimmed.startsWith("[")) {
        try {
          const parsed = JSON.parse(trimmed);
          return Array.isArray(parsed) ? parsed : [trimmed];
        } catch {
          return [trimmed.replace(/^\["?|"?\]$/g, "")];
        }
      }

      return [trimmed.replace(/^"+|"+$/g, "")];
    })
    .filter((url) => typeof url === "string" && /^https?:\/\//i.test(url));

  return cleaned.length > 0 ? cleaned : [FALLBACK_IMAGE];
}

export function getProductImage(images) {
  return normalizeImages(images)[0] || FALLBACK_IMAGE;
}