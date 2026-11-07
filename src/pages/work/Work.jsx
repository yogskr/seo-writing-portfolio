import {
  workData,
  bitdegreeArticles,
  hostingerArticles,
  wordpressArticles,
} from "../../data";
import { ArticleCards } from "../../components/cards/Cards";
import useIsScrolled from "../../hooks/useIsScrolled";

const logoBase =
  "w-28 p-1 md:p-2 border-2 border-solid border-pollar-night-nord3 rounded-lg shadow-small bg-snow-storm-nord5";

// Each company shown on the page, with its articles and logo sizing
const companySections = [
  {
    company: "bitdegree",
    articles: bitdegreeArticles,
    logoClassName:
      "w-28 md:w-36 p-2 md:p-4 border-2 border-solid border-pollar-night-nord3 rounded-lg shadow-small bg-snow-storm-nord5",
  },
  {
    company: "hostinger",
    articles: hostingerArticles,
    logoClassName: `${logoBase} md:w-40`,
  },
  {
    company: "wordpress",
    articles: wordpressArticles,
    logoClassName: `${logoBase} md:w-40`,
  },
];

function CompanySection({ company, articles, logoClassName }) {
  const { logo, title, desc } = workData.companies[company];

  return (
    <div className="col-span-12 flex flex-col items-center gap-4 md:gap-6">
      <figure className="flex items-center w-full gap-4 md:gap-6">
        <img src={logo} alt={title} className={logoClassName} />
        <figcaption className="lowercase flex items-center justify-center p-2 text-sm md:text-base font-semibold font-cascadia-code text-pollar-night-nord1 border-2 border-solid border-pollar-night-nord3 w-full h-full rounded-lg shadow-small bg-snow-storm-nord5 text-center">
          {desc}
        </figcaption>
      </figure>
      <ArticleCards articles={articles} />
    </div>
  );
}

export function Work() {
  const stickyHeader = useIsScrolled();

  return (
    <div className="lg:px-72 lg:py-16 lg:col-span-10 lg:row-span-10">
      <div className="bg-snow-storm-nord6 p-4 md:p-8 md:pb-4">
        <section
          className={`${stickyHeader ? "fixed lg:relative left-0 right-0 rounded-none shadow-none" : "sticky shadow-small"} top-0 flex flex-wrap items-center justify-between gap-4 bg-pollar-night-nord0 text-snow-storm-nord5 p-4 md:px-8 rounded-lg z-50 lg:z-10`}
        >
          <h2 className="text-lg md:text-2xl font-bold font-cascadia-code">
            {workData.header.title}
          </h2>
          <p className="text-sm md:text-base text-frost-nord7 tracking-tight md:tracking-normal font-jetbrains-mono">
            {workData.header.description}
          </p>
        </section>
      </div>

      <div className="grid grid-cols-12 auto-rows-auto gap-y-10 p-4 md:p-8 md:pt-4">
        {companySections.map((section) => (
          <CompanySection key={section.company} {...section} />
        ))}
      </div>
    </div>
  );
}
