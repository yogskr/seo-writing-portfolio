import { workData } from "../../data";
import { Icon } from "../icon/Icon";

/** Decorative: always shown beside the company name. */
export function CompanyLogo({ company, className = "size-12 p-1.5" }) {
  const { logo, logoWidth, logoHeight } = workData.companies[company];

  return (
    <span
      className={`grid shrink-0 place-items-center rounded-xl bg-snow ${className}`}
    >
      <img
        src={logo}
        alt=""
        width={logoWidth}
        height={logoHeight}
        loading="lazy"
      />
    </span>
  );
}

/** Leave out `company` and `label` where a heading already names the publisher. */
export function ArticleCard({ company, label, title, description, url }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="tile group flex flex-col gap-3 transition-[border-color,translate] hover:border-accent motion-safe:hover:-translate-y-0.5"
    >
      {company && (
        <span className="flex items-center justify-between">
          <CompanyLogo company={company} />
          <ExternalLinkArrow />
        </span>
      )}
      {label && <span className="eyebrow">{label}</span>}
      <span className="flex items-start justify-between gap-3">
        <h3 className="text-xl leading-snug font-semibold">{title}</h3>
        {!company && <ExternalLinkArrow />}
      </span>
      <p className="text-[0.95rem] text-soft">{description}</p>
    </a>
  );
}

function ExternalLinkArrow() {
  return (
    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-tile-raised transition-colors group-hover:bg-frost group-hover:text-ink">
      <Icon name="arrow" />
    </span>
  );
}
