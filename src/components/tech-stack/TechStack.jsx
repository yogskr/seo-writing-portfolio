import { resumeData } from "../../data";

export function TechStack({ className }) {
  return (
    <section className={`tile ${className}`}>
      <h2 className="eyebrow">{resumeData.techStack.title}</h2>
      <ul className="mt-3.5 grid grid-cols-2 gap-2">
        {resumeData.techStack.list.map(({ id, tech }) => (
          <li
            key={id}
            className="rounded-xl bg-tile-raised p-3 text-[0.95rem] font-medium"
          >
            {tech}
          </li>
        ))}
      </ul>
    </section>
  );
}
