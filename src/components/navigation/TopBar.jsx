import { navData } from "../../data";
import { ThemeSwitch } from "../theme/ThemeSwitch";
import { NavLinks } from "./NavLinks";

export function TopBar({ currentPath }) {
  return (
    <header className="z-30 mb-3 flex items-center justify-between rounded-2xl border border-line bg-tile py-2 pr-2 pl-4 md:sticky md:top-3 md:mb-4 md:rounded-full md:pl-5.5">
      <a href="/" className="flex min-h-11 items-center gap-2.5 font-bold">
        <span className="size-2.5 rounded-[3px] bg-frost" aria-hidden="true" />
        {navData.brand}
      </a>
      <nav data-main-nav aria-label="Main" className="hidden md:block">
        <NavLinks
          navId="top-nav"
          currentPath={currentPath}
          listClassName="flex gap-1"
          linkClassName="gap-2 px-3 py-2.5 max-lg:[&_svg]:hidden lg:px-4"
          pillClassName="rounded-full"
        />
      </nav>
      <div className="flex items-center gap-4">
        <span className="eyebrow hidden xl:inline">{navData.navTitle}</span>
        <ThemeSwitch />
      </div>
    </header>
  );
}
