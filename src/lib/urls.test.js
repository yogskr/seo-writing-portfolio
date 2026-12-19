import assert from "node:assert/strict";
import { test } from "node:test";

import { toAbsoluteUrl, toCleanPath } from "./urls.js";

const SITE = "https://yogaonpage.com";

test("removes the .html extension from a built page path", () => {
  assert.equal(toCleanPath("/work.html"), "/work");
});

test("keeps a single slash for the home page", () => {
  assert.equal(toCleanPath("/"), "/");
  assert.equal(toCleanPath("/index.html"), "/");
});

test("removes a trailing slash", () => {
  assert.equal(toCleanPath("/work/"), "/work");
});

test("builds absolute URLs from root-absolute paths", () => {
  assert.equal(toAbsoluteUrl("/work", SITE), `${SITE}/work`);
});
