const STAGING_BRANCH = "staging";

/**
 * Drafts are shown by the local dev server and on the staging site, never in a
 * production build. `branch` is the Git branch that Cloudflare is building.
 */
export function shouldShowDrafts({ isDev, branch }) {
  return isDev || branch === STAGING_BRANCH;
}
