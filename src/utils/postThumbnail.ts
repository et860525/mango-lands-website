import type { ImageMetadata } from "astro";
import type { CollectionEntry } from "astro:content";

const assetModules = import.meta.glob<{ default: ImageMetadata }>(
  "/src/assets/**/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}",
);

const firstImageRegex = /!\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/;

export async function getPostThumbnail(
  post: CollectionEntry<"posts">,
): Promise<ImageMetadata | undefined> {
  if (post.data.cover) {
    return post.data.cover;
  }

  const match = post.body.match(firstImageRegex);
  if (!match) {
    return undefined;
  }

  const resolvedPath = decodeURIComponent(
    new URL(match[1], `file:///src/content/posts/${post.id}`).pathname,
  );
  const loader = assetModules[resolvedPath];
  if (!loader) {
    return undefined;
  }

  const mod = await loader();
  return mod.default;
}
