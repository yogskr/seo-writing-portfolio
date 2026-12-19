import { getCollection } from "astro:content";

import { shouldShowDrafts } from "./drafts.js";
import { sortNewestFirst } from "./posts.js";

const areDraftsVisible = shouldShowDrafts({
  isDev: import.meta.env.DEV,
  // Set by Cloudflare Workers Builds
  branch: process.env.WORKERS_CI_BRANCH,
});

export async function getVisiblePosts() {
  const posts = await getCollection(
    "blog",
    ({ data }) => areDraftsVisible || !data.draft,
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
