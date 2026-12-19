import { NavLinks } from "./NavLinks";

export function BottomNav() {
  return (
    <nav
      aria-label="Main mobile"
      className="fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-50 rounded-[20px] border border-line bg-tile/95 backdrop-blur-md md:hidden"
    >
      <NavLinks
        pillId="bottom-nav-pill"
        pillRadius={14}
        listClassName="grid grid-cols-4 p-1.5"
        linkClassName="min-h-13 flex-col gap-0.5 rounded-[14px] py-2 text-xs"
      />
    </nav>
  );
}
