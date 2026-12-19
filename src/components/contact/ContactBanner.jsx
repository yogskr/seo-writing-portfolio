import { contactData, homeData } from "../../data";
import { Icon } from "../icon/Icon";
import { SocialLinks } from "./SocialLinks";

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
      <div className="flex shrink-0 flex-wrap gap-2.5">
        <a
          href={homeData.contact.link.url}
          className="button bg-ink text-snow focus-visible:outline-ink"
        >
          <Icon name="send" />
          {homeData.contact.link.title}
        </a>
        <SocialLinks linkClassName="bg-ink/12 hover:bg-ink/20 focus-visible:outline-ink" />
      </div>
    </section>
  );
}
