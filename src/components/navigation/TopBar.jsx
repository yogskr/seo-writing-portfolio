import { Link } from "react-router-dom";

import { navData } from "../../data";
import { ThemeSwitch } from "../theme/ThemeSwitch";
import { NavLinks } from "./NavLinks";

export function TopBar() {
  return (
    <header className="z-30 mb-3 flex items-center justify-between rounded-2xl border border-line bg-tile py-2 pr-2 pl-4 md:sticky md:top-3 md:mb-4 md:rounded-full md:pl-5.5">
      <Link to="/" className="flex items-center gap-2.5 font-bold">
        <span className="size-2.5 rounded-[3px] bg-frost" aria-hidden="true" />
        {navData.brand}
      </Link>
      <nav aria-label="Main" className="hidden md:block">
        <NavLinks
          pillId="top-bar-pill"
          pillRadius={999}
          listClassName="flex gap-1"
          linkClassName="gap-2 rounded-full px-3 py-2.5 lg:px-4"
        />
      </nav>
      <div className="flex items-center gap-4">
        <span className="eyebrow hidden lg:inline">{navData.navTitle}</span>
        <ThemeSwitch />
      </div>
    </header>
  );
}
