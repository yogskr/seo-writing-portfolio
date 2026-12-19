// Marks the link of the section being read
const links = [...document.querySelectorAll("#table-of-contents a")];
const headings = links.map((link) =>
  document.getElementById(decodeURIComponent(link.hash.slice(1))),
);

highlightCurrentHeading();
window.addEventListener("scroll", highlightCurrentHeading, { passive: true });

function highlightCurrentHeading() {
  const readingLine = window.innerHeight / 3;
  const passedHeadings = headings.filter(
    (heading) => heading.getBoundingClientRect().top < readingLine,
  );
  const currentIndex = Math.max(passedHeadings.length - 1, 0);

  links.forEach((link, index) => {
    if (index === currentIndex) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}
