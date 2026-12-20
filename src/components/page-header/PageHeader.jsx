export function PageHeader({ title, description, children }) {
  return (
    <header className="tile flex flex-wrap items-end justify-between gap-x-6 gap-y-2 bg-linear-160 from-tile-glow to-tile to-60%">
      <h1 className="text-4xl leading-none font-bold tracking-tight md:text-5xl">
        {title}
      </h1>
      <p className="eyebrow">{description}</p>
      {children && <div className="flex w-full pt-2">{children}</div>}
    </header>
  );
}
