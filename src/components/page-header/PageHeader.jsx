import useIsScrolled from "../../hooks/useIsScrolled";

export function PageHeader({ title, description }) {
  const stickyHeader = useIsScrolled();

  return (
    <div className="bg-snow-storm-nord6 p-4 md:p-8 md:pb-4">
      <section
        className={`${stickyHeader ? "fixed lg:relative left-0 right-0 rounded-none shadow-none" : "sticky shadow-small"} top-0 flex flex-wrap items-center justify-between gap-4 bg-pollar-night-nord0 text-snow-storm-nord5 p-4 md:px-8 rounded-lg z-50 lg:z-10`}
      >
        <h2 className="text-lg md:text-2xl font-bold font-cascadia-code">
          {title}
        </h2>
        <p className="text-sm md:text-base text-frost-nord7 tracking-tight md:tracking-normal font-jetbrains-mono">
          {description}
        </p>
      </section>
    </div>
  );
}
