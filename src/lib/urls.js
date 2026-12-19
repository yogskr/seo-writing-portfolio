/** Astro reports the built file name (/work.html); public URLs leave it out. */
export function toCleanPath(pathname) {
  const path = pathname
    .replace(/\.html$/, "")
    .replace(/\/index$/, "/")
    .replace(/\/+$/, "");

  return path || "/";
}

export function toAbsoluteUrl(path, site) {
  return new URL(path, site).href;
}
