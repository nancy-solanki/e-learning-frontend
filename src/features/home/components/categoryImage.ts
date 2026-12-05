export function getImageSource(value: unknown, fallback: string) {
  if (typeof value === 'string' && value.trim()) return value;
  if (value && typeof value === 'object') {
    const image = value as { url?: unknown; image?: unknown; src?: unknown };
    const source = [image.url, image.image, image.src].find(
      (item): item is string => typeof item === 'string' && Boolean(item.trim())
    );
    if (source) return source;
  }
  return fallback;
}

export function toImageUrl(image: string) {
  if (/^(https?:|\/|data:|blob:)/i.test(image)) return image;
  return `https://images.unsplash.com/${image}?auto=format&fit=crop&w=500&q=70`;
}
