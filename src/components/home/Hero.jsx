import { Link } from "react-router-dom";

import { heroData } from "../../data";
import { Icon } from "../icon/Icon";

export function Hero() {
  return (
    <section className="tile col-span-2 flex flex-col justify-between gap-5 bg-linear-160 from-tile-glow to-tile to-60% md:col-span-7 md:min-h-125">
      <p className="flex w-fit items-center gap-2 rounded-full bg-positive-tint px-3 py-1.5 font-mono text-[0.8125rem] font-medium text-positive">
        <span className="size-2 rounded-full bg-positive" aria-hidden="true" />
        {heroData.status}
      </p>
      <div>
        <h1 className="text-[2.375rem] leading-[1.03] font-bold tracking-tight lg:text-6xl">
          {heroData.greeting}
          <br />
          <span className="text-accent">{heroData.specialty}</span>{" "}
          {heroData.goal}
        </h1>
        <p className="mt-4 max-w-[48ch] text-soft md:text-lg">
          {heroData.desc}
        </p>
        <div className="mt-6 flex flex-wrap gap-2.5">
          <Link
            to={heroData.contact.url}
            className="button grow bg-frost text-ink hover:brightness-108 md:grow-0"
          >
            {heroData.contact.title}
            <Icon name="arrow" />
          </Link>
          <a
            href={heroData.downloadResume.link}
            target="_blank"
            rel="noopener noreferrer"
            className="button grow border border-line bg-tile-raised hover:bg-line md:grow-0"
          >
            <Icon name="download" />
            {heroData.downloadResume.title}
          </a>
        </div>
      </div>
    </section>
  );
}

/** Stays dark in both themes because the portrait has a dark background. */
export function Portrait() {
  return (
    <figure className="relative col-span-2 aspect-square overflow-hidden rounded-[1.25rem] border border-line bg-ink md:col-span-5 md:aspect-auto">
      <img
        src={heroData.image}
        alt={`Portrait of ${heroData.author}`}
        width={heroData.imageWidth}
        height={heroData.imageHeight}
        className="absolute inset-0 size-full object-cover object-top"
      />
      <figcaption className="absolute bottom-3.5 left-3.5 max-w-[calc(100%-1.75rem)] rounded-xl bg-ink/90 px-3.5 py-2 text-snow">
        <span className="block text-[0.95rem] font-bold">
          {heroData.author}
        </span>
        <span className="block font-mono text-xs text-[#c4cbd8]">
          {heroData.role}
        </span>
      </figcaption>
    </figure>
  );
}
