import { Icon } from "../icon/Icon";

export function SectionTitle({ title, link }) {
  return (
    <div className="col-span-full flex items-end justify-between px-1 pt-6 md:pt-10">
      <h2 className="text-2xl leading-tight font-bold tracking-tight md:text-3xl">
        {title}
      </h2>
      <MoreLink {...link} />
    </div>
  );
}

export function MoreLink({ title, url }) {
  return (
    <a
      href={url}
      className="flex min-h-11 w-fit shrink-0 items-center gap-1.5 font-semibold text-accent underline-offset-4 hover:underline"
    >
      {title}
      <Icon name="arrow" />
    </a>
  );
}
