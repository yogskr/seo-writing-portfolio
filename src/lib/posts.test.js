import assert from "node:assert/strict";
import { test } from "node:test";

import {
  formatDate,
  getReadingMinutes,
  getRelatedPosts,
  sortNewestFirst,
} from "./posts.js";

function createPost(id, category, isoDate) {
  const publishedDate = isoDate ? new Date(isoDate) : undefined;

  return { id, data: { category, publishedDate } };
}

const getIds = (posts) => posts.map((post) => post.id);

test("sorts posts from newest to oldest, with undated drafts first", () => {
  const posts = [
    createPost("old", "seo", "2026-01-01"),
    createPost("draft", "seo"),
    createPost("new", "seo", "2026-02-01"),
  ];

  assert.deepEqual(getIds(sortNewestFirst(posts)), ["draft", "new", "old"]);
});

test("lists related posts from the same category first", () => {
  const current = createPost("current", "geo");
  const posts = [current, createPost("a", "seo"), createPost("b", "geo")];

  assert.deepEqual(getIds(getRelatedPosts(current, posts)), ["b", "a"]);
});

test("returns at most three related posts", () => {
  const current = createPost("current", "geo");
  const posts = ["a", "b", "c", "d"].map((id) => createPost(id, "seo"));

  assert.equal(getRelatedPosts(current, posts).length, 3);
});

test("returns no related posts when the post is the only one", () => {
  const current = createPost("current", "geo");

  assert.deepEqual(getRelatedPosts(current, [current]), []);
});

test("never shows a reading time below one minute", () => {
  assert.equal(getReadingMinutes("Three short words"), 1);
});

test("rounds the reading time at 200 words per minute", () => {
  assert.equal(getReadingMinutes("word ".repeat(500)), 3);
});

test("formats dates the same way in every time zone", () => {
  assert.equal(formatDate(new Date("2026-12-19")), "19 Dec 2026");
});
