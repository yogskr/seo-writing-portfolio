import assert from "node:assert/strict";
import { test } from "node:test";

import { shouldShowDrafts } from "./drafts.js";

test("shows drafts on the local dev server", () => {
  assert.equal(shouldShowDrafts({ isDev: true, branch: undefined }), true);
});

test("shows drafts when the staging branch is built", () => {
  assert.equal(shouldShowDrafts({ isDev: false, branch: "staging" }), true);
});

test("hides drafts when the main branch is built", () => {
  assert.equal(shouldShowDrafts({ isDev: false, branch: "main" }), false);
});

test("hides drafts in a build without a known branch", () => {
  assert.equal(shouldShowDrafts({ isDev: false, branch: undefined }), false);
});
