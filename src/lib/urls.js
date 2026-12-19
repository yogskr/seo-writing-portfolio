/** Turns a page URL into its file in dist/, following `build.format: "file"`. */
export function toBuiltFilePath(pageUrl) {
  const path = toCleanPath(new URL(pageUrl).pathname);

  return path === "/" ? "index.html" : `${path.slice(1)}.html`;
}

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

export function getCategoryPath(categoryId) {
  return `/blog/category/${categoryId}`;
}
