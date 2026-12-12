import type { ImageMetadata } from "astro";

const videos = import.meta.glob<string>("/src/media/**/*.{mp4,webm,mov}", {
  query: "?url",
  import: "default",
  eager: true,
});

const images = import.meta.glob<ImageMetadata>("/src/media/**/*.{jpg,jpeg,png,webp,avif}", {
  import: "default",
  eager: true,
});

const key = (file: string) => `/src/media/${file}`;

export function videoUrl(file: string): string | undefined {
  return videos[key(file)];
}

export function image(file: string): ImageMetadata | undefined {
  return images[key(file)];
}

export function poster(file: string): ImageMetadata | undefined {
  const base = file.replace(/\.[^.]+$/, "");
  return ["jpg", "jpeg", "png", "webp"].map((ext) => image(`${base}.${ext}`)).find(Boolean);
}

export function exists(file: string): boolean {
  return Boolean(videoUrl(file) ?? image(file));
}

export const showPlaceholders = import.meta.env.DEV;
