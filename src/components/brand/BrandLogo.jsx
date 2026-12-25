import { navData } from "../../data";

export function BrandLogo() {
  const { boldName, restOfName } = navData.brand;

  return (
    <span className="text-lg leading-none tracking-tight whitespace-nowrap">
      <span className="font-bold">{boldName}</span> {restOfName}
    </span>
  );
}
