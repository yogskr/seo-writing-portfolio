import { Link } from "react-router-dom";

import {
  contactData,
  featuredArticles,
  homeData,
  resumeData,
  workData,
} from "../../data";
import { ArticleCard } from "../cards/Cards";
import { SocialLinks } from "../contact/SocialLinks";
import { Icon } from "../icon/Icon";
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

export function ContactBanner() {
  const availability = contactData.availability.description
    .map((job) => job.name)
    .join(" · ");

  return (
    <section className="tile col-span-full flex flex-col items-start justify-between gap-6 border-frost bg-frost text-ink lg:flex-row lg:items-center">
      <div>
        <p className="eyebrow text-ink">{availability}</p>
        <h2 className="mt-1 text-3xl leading-tight font-bold tracking-tight lg:text-[2.6rem]">
          {homeData.contact.title}
        </h2>
      </div>
      <div className="flex flex-wrap gap-2.5">
        <Link
          to={homeData.contact.link.url}
          className="button bg-ink text-snow focus-visible:outline-ink"
        >
          <Icon name="send" />
          {homeData.contact.link.title}
        </Link>
        <SocialLinks linkClassName="bg-ink/12 hover:bg-ink/20 focus-visible:outline-ink" />
      </div>
    </section>
  );
}

function SectionTitle({ title, link }) {
  return (
    <div className="col-span-full flex items-end justify-between px-1 pt-6 md:pt-10">
      <h2 className="text-2xl leading-tight font-bold tracking-tight md:text-3xl">
        {title}
      </h2>
      <Link
        to={link.url}
        className="flex min-h-11 shrink-0 items-center gap-1.5 font-semibold text-accent underline-offset-4 hover:underline"
      >
        {link.title}
        <Icon name="arrow" />
      </Link>
    </div>
  );
}
