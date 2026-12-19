import { featuredArticles, homeData, resumeData, workData } from "../../data";
import { ArticleCard } from "../cards/Cards";
import { SectionTitle } from "../section-title/SectionTitle";
import { TechStack } from "../tech-stack/TechStack";

const recentRoles = homeData.resume.roleIds.map((roleId) =>
  resumeData.work.jobs.find((job) => job.id === roleId),
);

export function Stats() {
  const publisherCount = Object.keys(workData.companies).length;

  return (
    <>
      <div className="tile flex flex-col justify-between gap-6 md:col-span-3">
        <h2 className="eyebrow">{homeData.experience.title}</h2>
        <p className="text-4xl leading-none font-bold tracking-tight text-highlight lg:text-[3.25rem]">
          {homeData.experience.value}
        </p>
      </div>
      <div className="tile flex flex-col justify-between gap-6 md:col-span-3">
        <h2 className="eyebrow">{homeData.publishers.title}</h2>
        <p className="text-4xl leading-none font-bold tracking-tight text-positive lg:text-[3.25rem]">
          {publisherCount}
        </p>
      </div>
    </>
  );
}

export function Specialty() {
  return (
    <section className="tile col-span-2 md:col-span-6">
      <h2 className="eyebrow">{homeData.specialty.title}</h2>
      <p className="mt-2.5 text-2xl leading-tight font-semibold">
        {homeData.specialty.desc}
      </p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {homeData.specialty.niches.map((niche) => (
          <li key={niche} className="chip">
            {niche}
          </li>
        ))}
      </ul>
    </section>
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

export function ExperienceAndTools() {
  return (
    <>
      <SectionTitle title={homeData.resume.title} link={homeData.resume.link} />
      <section className="tile col-span-2 md:col-span-8">
        <h3 className="eyebrow">{homeData.resume.rolesTitle}</h3>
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
      <TechStack className="col-span-2 md:col-span-4" />
    </>
  );
}
