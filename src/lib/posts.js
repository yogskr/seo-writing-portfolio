const WORDS_PER_MINUTE = 200;
const MAX_RELATED_POSTS = 3;

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

/** Drafts may have no date yet, so they come first while being written. */
export function sortNewestFirst(posts) {
  const getTime = (post) => post.data.publishedDate?.getTime() ?? Infinity;

  return posts.toSorted((a, b) => {
    const isSameTime = getTime(a) === getTime(b);

    return isSameTime ? a.id.localeCompare(b.id) : getTime(b) - getTime(a);
  });
}

/** Posts from the same category first, then the rest, in the given order. */
export function getRelatedPosts(currentPost, posts) {
  const otherPosts = posts.filter((post) => post.id !== currentPost.id);
  const isSameCategory = (post) =>
    post.data.category === currentPost.data.category;

  return [
    ...otherPosts.filter(isSameCategory),
    ...otherPosts.filter((post) => !isSameCategory(post)),
  ].slice(0, MAX_RELATED_POSTS);
}

export function getReadingMinutes(text) {
  const wordCount = text.split(/\s+/).filter(Boolean).length;

  return Math.max(1, Math.round(wordCount / WORDS_PER_MINUTE));
}

export function formatDate(date) {
  return dateFormatter.format(date);
}
