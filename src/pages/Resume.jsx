import { PageHeader } from "../components/page-header/PageHeader";
import { TechStack } from "../components/tech-stack/TechStack";
import { resumeData } from "../data";

export function Resume() {
  return (
    <div className="grid gap-3 md:grid-cols-12 md:gap-4">
      <div className="md:col-span-12">
        <PageHeader
          title={resumeData.header.title}
          description={resumeData.header.description}
        />
      </div>

      {/* About Me */}
      <section className="tile md:col-span-5">
        <h2 className="eyebrow">{resumeData.about.title}</h2>
        <p className="mt-2.5 text-xl leading-snug font-semibold">
          {resumeData.about.description}
        </p>
      </section>

      {/* Experience Label */}
      <section className="tile flex flex-col justify-between gap-6 md:col-span-3">
        <h2 className="eyebrow">{resumeData.experience.title}</h2>
        <p className="text-4xl leading-none font-bold tracking-tight text-highlight">
          {resumeData.experience.description}
        </p>
      </section>

      {/* Tech Stack */}
      <TechStack className="md:col-span-4" />

      {/* Work Experience */}
      <h2 className="px-1 pt-6 text-2xl font-bold tracking-tight md:col-span-12 md:pt-8 md:text-3xl">
        {resumeData.work.title}
      </h2>
      {resumeData.work.jobs.map((job) => (
        <JobTile key={job.id} job={job} />
      ))}
    </div>
  );
}

function JobTile({ job }) {
  return (
    <article className="tile grid gap-4 md:col-span-12 md:grid-cols-3 md:gap-8">
      <div>
        <p className="eyebrow">{job.duration}</p>
        <h3 className="mt-2 text-xl leading-snug font-semibold">{job.role}</h3>
        <p className="mt-1 text-accent">{job.company}</p>
      </div>
      <ul className="flex list-disc flex-col gap-2 pl-5 text-soft marker:text-accent md:col-span-2">
        {job.description.map((responsibility) => (
          <li key={responsibility}>{responsibility}</li>
        ))}
      </ul>
    </article>
  );
}
