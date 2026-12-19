// About is a section of the Home page, so the server cannot know which of the
// two links is current. This moves the highlight when the URL hash changes.
// A view transition, as used between pages, freezes the page while it starts and
// can hold up the scroll, so here the highlight is animated on its own.
const ABOUT_HASH = "#about";
const SLIDE_OPTIONS = { duration: 300, easing: "ease-out" };
const navLists = document.querySelectorAll("nav[data-main-nav]");

navLists.forEach(highlightCurrentLink);
window.addEventListener("hashchange", () => navLists.forEach(slideHighlight));

function slideHighlight(nav) {
  const previousBox = getHighlight(nav).getBoundingClientRect();

  highlightCurrentLink(nav);

  const highlight = getHighlight(nav);
  const currentBox = highlight.getBoundingClientRect();
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (prefersReducedMotion) return;

  const offset = previousBox.left - currentBox.left;

  highlight.animate(
    [
      { translate: `${offset}px`, width: `${previousBox.width}px` },
      { translate: "0px", width: `${currentBox.width}px` },
    ],
    SLIDE_OPTIONS,
  );
}

function highlightCurrentLink(nav) {
  const isAbout = window.location.hash === ABOUT_HASH;

  setCurrent(nav.querySelector('a[href="/"]'), isAbout ? null : "page");
  setCurrent(
    nav.querySelector(`a[href="/${ABOUT_HASH}"]`),
    isAbout ? "true" : null,
  );
}

function getHighlight(nav) {
  return nav.querySelector("a[aria-current] [data-highlight]");
}

function setCurrent(link, value) {
  if (value) {
    link.setAttribute("aria-current", value);
  } else {
    link.removeAttribute("aria-current");
  }
}
