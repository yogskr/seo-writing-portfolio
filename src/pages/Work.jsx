import { ArticleCard, CompanyLogo } from "../components/cards/Cards";
import { PageHeader } from "../components/page-header/PageHeader";
import {
  workData,
  bitdegreeArticles,
  hostingerArticles,
  wordpressArticles,
} from "../data";

// Each company shown on the page, with its articles
const companySections = [
  { company: "bitdegree", articles: bitdegreeArticles },
  { company: "hostinger", articles: hostingerArticles },
  { company: "wordpress", articles: wordpressArticles },
];

export function Work() {
  return (
    <div>
      <PageHeader
        title={workData.header.title}
        description={workData.header.description}
      />
      {companySections.map((section) => (
        <CompanySection key={section.company} {...section} />
      ))}
    </div>
  );
}

function CompanySection({ company, articles }) {
  const { title, desc } = workData.companies[company];

  return (
    <section className="pt-8 md:pt-10">
      <div className="mb-4 flex items-center gap-3.5 px-1">
        <CompanyLogo company={company} className="w-24 px-2 py-1" />
        <div>
          <h2 className="text-2xl leading-tight font-bold tracking-tight md:text-3xl">
            {title}
          </h2>
          <p className="text-soft">{desc}</p>
        </div>
      </div>
      <div className="grid gap-3 md:grid-cols-3 md:gap-4">
        {articles.map((article) => (
          <ArticleCard
            key={article.id}
            company={company}
            label={title}
            title={article.title}
            description={article.description}
            url={article.url}
          />
        ))}
      </div>
    </section>
  );
}
