import {
  workData,
  bitdegreeArticles,
  hostingerArticles,
  wordpressArticles,
} from "../data";
import { ArticleCards } from "../components/cards/Cards";
import { PageHeader } from "../components/page-header/PageHeader";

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
  const { logo, logoWidth, logoHeight, title, desc } =
    workData.companies[company];

  return (
    <div className="col-span-12 flex flex-col items-center gap-4 md:gap-6">
      <figure className="flex items-center w-full gap-4 md:gap-6">
        <img
          src={logo}
          alt={title}
          width={logoWidth}
          height={logoHeight}
          className={logoClassName}
        />
        <figcaption className="lowercase flex items-center justify-center p-2 text-sm md:text-base font-semibold font-cascadia-code text-pollar-night-nord1 border-2 border-solid border-pollar-night-nord3 w-full h-full rounded-lg shadow-small bg-snow-storm-nord5 text-center">
          {desc}
        </figcaption>
      </figure>
      <ArticleCards articles={articles} />
    </div>
  );
}

export function Work() {
  return (
    <div className="lg:px-72 lg:py-16 lg:col-span-10 lg:row-span-10">
      <PageHeader
        title={workData.header.title}
        description={workData.header.description}
      />

      <div className="grid grid-cols-12 auto-rows-auto gap-y-10 p-4 md:p-8 md:pt-4">
        {companySections.map((section) => (
          <CompanySection key={section.company} {...section} />
        ))}
      </div>
    </div>
  );
}
