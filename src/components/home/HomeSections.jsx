import { featuredArticles, heroData, homeData, resumeData } from "../../data";
import { ArticleCard } from "../cards/Cards";
import { Icon } from "../icon/Icon";
import { SectionTitle } from "../section-title/SectionTitle";

const recentRoles = homeData.about.roleIds.map((roleId) =>
  resumeData.work.jobs.find((job) => job.id === roleId),
);

export function About() {
  return (
    <>
      <SectionTitle
        id="about"
        title={homeData.about.title}
        link={homeData.about.link}
      />
      <Bio />
      <RecentRoles />
    </>
  );
}

export function SelectedWork() {
  return (
    <>
      <SectionTitle title={homeData.work.title} link={homeData.work.link} />
      <div className="col-span-full grid gap-3 md:grid-cols-3 md:gap-4">
        {featuredArticles.map((article) => (
          <ArticleCard key={article.url} {...article} />
        ))}
      </div>
    </>
  );
}

function Bio() {
  const { downloadResume } = heroData;

  return (
    <section
      aria-label="Short bio"
      className="tile flex flex-col items-start gap-3 md:col-span-5"
    >
      {homeData.about.paragraphs.map((paragraph) => (
        <p key={paragraph} className="text-soft">
          {paragraph}
        </p>
      ))}
      <ul className="mt-2 flex flex-wrap gap-2">
        {homeData.about.niches.map((niche) => (
          <li key={niche} className="chip">
            {niche}
          </li>
        ))}
      </ul>
      <a
        href={downloadResume.link}
        target="_blank"
        rel="noopener noreferrer"
        className="button mt-3 border border-line bg-tile-raised hover:bg-line"
      >
        <Icon name="download" />
        {downloadResume.title}
      </a>
    </section>
  );
}

function RecentRoles() {
  return (
    <section className="tile md:col-span-7">
      <h3 className="eyebrow">{homeData.about.rolesTitle}</h3>
      <ol className="mt-3.5">
        {recentRoles.map((job) => (
          <li
            key={job.id}
            className="flex flex-col justify-between gap-x-4 border-t border-line py-3.5 lg:flex-row"
          >
            <span className="font-semibold">
              {job.role} · {job.company}
            </span>
            <span className="text-[0.95rem] text-soft lg:whitespace-nowrap">
              {job.duration}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
