import { navData } from "../../data";
import { Icon } from "../icon/Icon";

/**
 * The highlight behind the current link slides between pages through CSS view
 * transitions, so each nav needs its own navId to keep the names unique.
 */
export function NavLinks({
  navId,
  currentPath,
  listClassName,
  linkClassName,
  pillClassName,
}) {
  return (
    <ul className={listClassName}>
      {navData.links.map((link) => (
        <li key={link.id}>
          <a
            href={link.url}
            aria-current={getAriaCurrent(link, currentPath)}
            className={`group relative flex items-center font-medium text-soft transition-colors hover:text-main aria-[current]:text-ink ${linkClassName}`}
          >
            <span
              data-highlight
              aria-hidden="true"
              style={{ viewTransitionName: `${navId}-pill` }}
              className={`absolute inset-0 hidden bg-frost group-aria-[current]:block ${pillClassName}`}
            />
            <span
              style={{
                viewTransitionName: `${navId}-${link.id}`,
                viewTransitionClass: "nav-label",
              }}
              className="relative z-10 flex items-center gap-[inherit] [flex-direction:inherit]"
            >
              <Icon name={link.icon} />
              {link.name}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function getAriaCurrent(link, currentPath) {
  if (currentPath === link.url) return "page";

  const isInSection = link.section && currentPath.startsWith(link.section);

  return isInSection ? "true" : undefined;
}
