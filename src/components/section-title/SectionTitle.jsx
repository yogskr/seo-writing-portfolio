import { Icon } from "../icon/Icon";

export function SectionTitle({ id, title, link }) {
  return (
    <div
      id={id}
      className="col-span-full scroll-mt-20 flex flex-wrap items-end justify-between gap-x-4 px-1 pt-6 md:pt-10"
    >
      <h2 className="text-2xl leading-tight font-bold tracking-tight md:text-3xl">
        {title}
      </h2>
      {link && <MoreLink {...link} />}
    </div>
  );
}

export function MoreLink({ title, url, className = "" }) {
  return (
    <a
      href={url}
      className={`flex min-h-11 w-fit shrink-0 items-center gap-1.5 font-semibold text-accent underline-offset-4 hover:underline ${className}`}
    >
      {title}
      <Icon name="next" />
    </a>
  );
}
