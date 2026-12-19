import assert from "node:assert/strict";
import { test } from "node:test";

import { toAbsoluteUrl, toBuiltFilePath, toCleanPath } from "./urls.js";

const SITE = "https://yogaonpage.com";

test("removes the .html extension from a built page path", () => {
  assert.equal(toCleanPath("/blog/category/seo.html"), "/blog/category/seo");
});

test("keeps a single slash for the home page", () => {
  assert.equal(toCleanPath("/"), "/");
  assert.equal(toCleanPath("/index.html"), "/");
});

test("removes a trailing slash", () => {
  assert.equal(toCleanPath("/work/"), "/work");
});

test("maps page URLs to their built files", () => {
  assert.equal(toBuiltFilePath(`${SITE}/`), "index.html");
  assert.equal(toBuiltFilePath(`${SITE}/work`), "work.html");
  assert.equal(toBuiltFilePath(`${SITE}/blog/a-post`), "blog/a-post.html");
});

test("builds absolute URLs from root-absolute paths", () => {
  assert.equal(toAbsoluteUrl("/work", SITE), `${SITE}/work`);
});
