import { getCollection } from "astro:content";

import { sortNewestFirst } from "./posts.js";

/** Drafts are visible in `npm run dev` only, never in a build. */
export async function getVisiblePosts() {
  const posts = await getCollection(
    "blog",
    ({ data }) => import.meta.env.DEV || !data.draft,
  );

  return sortNewestFirst(posts);
}

export async function getPostsInCategory(categoryId) {
  const posts = await getVisiblePosts();

  return posts.filter((post) => post.data.category === categoryId);
}

export function getPostPath(post) {
  return `/blog/${post.id}`;
}
