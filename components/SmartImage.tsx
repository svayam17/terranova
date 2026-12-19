"use client";

import NextImage, { type ImageLoaderProps, type ImageProps } from "next/image";

/*
 * Drop-in replacement for next/image.
 *
 * Photos hosted on Unsplash are resized by Unsplash's own image CDN
 * (fast, cached worldwide) instead of being downloaded and resized by
 * our Node server on every new size. Local photos (/projects, etc.)
 * still go through Next's optimizer, which is cached for a year
 * (see images.minimumCacheTTL in next.config.mjs).
 */
function unsplashLoader({ src, width, quality }: ImageLoaderProps) {
  const url = new URL(src);
  url.searchParams.set("w", String(width));
  url.searchParams.set("q", String(quality ?? 70));
  url.searchParams.set("auto", "format");
  return url.toString();
}

export default function SmartImage(props: ImageProps) {
  const isUnsplash = typeof props.src === "string" && props.src.startsWith("https://images.unsplash.com/");
  return <NextImage {...props} loader={isUnsplash ? unsplashLoader : props.loader} />;
}
