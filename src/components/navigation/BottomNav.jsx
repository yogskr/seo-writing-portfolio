import { NavLinks } from "./NavLinks";

export function BottomNav({ currentPath }) {
  return (
    <nav
      data-main-nav
      aria-label="Main mobile"
      className="fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-50 rounded-[20px] border border-line bg-tile/95 backdrop-blur-md md:hidden"
    >
      <NavLinks
        navId="bottom-nav"
        currentPath={currentPath}
        listClassName="grid grid-cols-4 p-1.5"
        linkClassName="min-h-13 flex-col justify-center gap-0.5 py-2 text-xs"
        pillClassName="rounded-[14px]"
      />
    </nav>
  );
}
