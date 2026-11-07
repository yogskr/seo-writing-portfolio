import {
  workData,
  bitdegreeArticles,
  hostingerArticles,
  wordpressArticles,
} from "../../data";
import { ArticleCards } from "../../components/cards/Cards";
import useIsScrolled from "../../hooks/useIsScrolled";

export function Work() {
  const stickyHeader = useIsScrolled();

  return (
    <div className="lg:px-72 lg:py-16 lg:col-span-10 lg:row-span-10">
      <div className="bg-snow-storm-nord6 p-4 md:p-8 md:pb-4">
        <section
          className={`${stickyHeader ? "fixed lg:relative left-0 right-0 rounded-none shadow-none" : "sticky shadow-small"} top-0 flex flex-wrap items-center justify-between gap-4 bg-pollar-night-nord0 text-snow-storm-nord5 p-4 md:px-8 rounded-lg z-50 lg:z-10`}
        >
          <h2 className="text-lg md:text-2xl font-bold font-cascadia-code">
            {workData.header.title}
          </h2>
          <p className="text-sm md:text-base text-frost-nord7 tracking-tight md:tracking-normal font-jetbrains-mono">
            {workData.header.description}
          </p>
        </section>
      </div>

      {/* BitDegree Cards */}
      <div className="grid grid-cols-12 auto-rows-auto gap-y-10 p-4 md:p-8 md:pt-4">
        <div className="col-span-12 flex flex-col items-center gap-4 md:gap-6">
          <figure className="flex items-center justify-center w-full gap-4 md:gap-6">
            <img
              src={workData.companies.bitdegree.logo}
              alt={workData.companies.bitdegree.title}
              className="w-28 md:w-36 p-2 md:p-4 border-2 border-solid border-pollar-night-nord3 rounded-lg shadow-small bg-snow-storm-nord5"
            />
            <figcaption className="lowercase flex items-center justify-center p-2 text-sm md:text-base font-semibold font-cascadia-code text-pollar-night-nord1 border-2 border-solid border-pollar-night-nord3 w-full h-full rounded-lg shadow-small bg-snow-storm-nord5 text-center ">
              {workData.companies.bitdegree.desc}
            </figcaption>
          </figure>
          <ArticleCards articles={bitdegreeArticles} />
        </div>

        {/* Hostinger Cards */}
        <div className="col-span-12 flex flex-col items-center gap-4 md:gap-6">
          <figure className="flex items-center w-full gap-4 md:gap-6">
            <img
              src={workData.companies.hostinger.logo}
              alt={workData.companies.hostinger.title}
              className="w-28 md:w-40 md:p-2 p-1 border-2 border-solid border-pollar-night-nord3 rounded-lg shadow-small  bg-snow-storm-nord5"
            />
            <figcaption className="lowercase flex items-center justify-center p-2 text-sm md:text-base font-semibold font-cascadia-code text-pollar-night-nord1 border-2 border-solid border-pollar-night-nord3 w-full h-full rounded-lg shadow-small  bg-snow-storm-nord5 text-center ">
              {workData.companies.hostinger.desc}
            </figcaption>
          </figure>
          <ArticleCards articles={hostingerArticles} />
        </div>

        {/* WordPress Cards*/}
        <div className="col-span-12 flex flex-col items-center gap-4 md:gap-6">
          <figure className="flex items-center w-full gap-4 md:gap-6">
            <img
              src={workData.companies.wordpress.logo}
              alt={workData.companies.wordpress.title}
              className="w-28 md:w-40 p-1 md:p-2 border-2 border-solid border-pollar-night-nord3 rounded-lg shadow-small bg-snow-storm-nord5"
            />
            <figcaption className="lowercase flex items-center justify-center p-2 text-sm md:text-base font-semibold font-cascadia-code text-pollar-night-nord1 border-2 border-solid border-pollar-night-nord3 w-full h-full rounded-lg shadow-small bg-snow-storm-nord5 text-center">
              {workData.companies.wordpress.desc}
            </figcaption>
          </figure>
          <ArticleCards articles={wordpressArticles} />
        </div>
      </div>
    </div>
  );
}
