import { PageHeader } from "../page-header/PageHeader";
import { resumeData } from "../../data";
import { DownloadResumeButton } from "./DownloadResumeButton";

export function Resume() {
  return (
    <div className="grid gap-3 md:grid-cols-12 md:gap-4">
      <div className="md:col-span-12">
        <PageHeader
          title={resumeData.header.title}
          description={resumeData.header.description}
        >
          <DownloadResumeButton />
        </PageHeader>
      </div>

      {/* About Me */}
      <section className="tile md:col-span-8">
        <h2 className="eyebrow">{resumeData.about.title}</h2>
        <p className="mt-2.5 text-lg leading-snug font-semibold md:text-xl">
          {resumeData.about.description}
        </p>
      </section>

      {/* Experience Label */}
      <section className="tile flex flex-col justify-between gap-6 md:col-span-4">
        <h2 className="eyebrow">{resumeData.experience.title}</h2>
        <p className="text-4xl leading-none font-bold tracking-tight text-highlight">
          {resumeData.experience.description}
        </p>
      </section>

      {/* Work Experience */}
      <SectionHeading>{resumeData.work.title}</SectionHeading>
      {resumeData.work.jobs.map((job) => (
        <JobTile key={job.id} job={job} />
      ))}

      {/* Skills */}
      <SectionHeading>{resumeData.skills.title}</SectionHeading>
      {resumeData.skills.groups.map((group) => (
        <SkillTile key={group.title} group={group} />
      ))}

      <Education />
      <Languages />
    </div>
  );
}

function SectionHeading({ children }) {
  return (
    <h2 className="px-1 pt-6 text-2xl font-bold tracking-tight md:col-span-12 md:pt-8 md:text-3xl">
      {children}
    </h2>
  );
}

function JobTile({ job }) {
  return (
    <article className="tile grid gap-4 md:col-span-12 md:grid-cols-3 md:gap-8">
      <div>
        <p className="eyebrow">{job.duration}</p>
        <h3 className="mt-2 text-xl leading-snug font-semibold">{job.role}</h3>
        <p className="mt-1 text-accent">{job.company}</p>
        <p className="mt-1 text-sm text-muted">{job.location}</p>
      </div>
      <ul className="flex list-disc flex-col gap-2 pl-5 text-soft marker:text-accent md:col-span-2">
        {job.description.map((responsibility) => (
          <li key={responsibility}>{responsibility}</li>
        ))}
      </ul>
    </article>
  );
}

function SkillTile({ group }) {
  return (
    <section className="tile md:col-span-6">
      <h3 className="eyebrow">{group.title}</h3>
      <ul className="mt-3.5 flex flex-wrap gap-2">
        {group.list.map((skill) => (
          <li key={skill} className="chip">
            {skill}
          </li>
        ))}
      </ul>
    </section>
  );
}

function Education() {
  const { title, degree, school, detail } = resumeData.education;

  return (
    <section className="tile md:col-span-7">
      <h2 className="eyebrow">{title}</h2>
      <p className="mt-2.5 text-xl leading-snug font-semibold">{degree}</p>
      <p className="mt-1 text-accent">{school}</p>
      <p className="mt-1 text-sm text-muted">{detail}</p>
    </section>
  );
}

function Languages() {
  return (
    <section className="tile md:col-span-5">
      <h2 className="eyebrow">{resumeData.languages.title}</h2>
      <ul className="mt-2.5 flex flex-col gap-2">
        {resumeData.languages.list.map(({ name, level }) => (
          <li key={name}>
            <span className="font-semibold">{name}</span>
            <span className="block text-sm text-soft">{level}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
