import { navData } from "../../data";

const LINE_HEIGHT = 5.6;
const LINE_RADIUS = 1.9;

// Lines of text as { x, y, width }, on a 48 by 48 grid
const PLAIN_LINES = [
  { x: 19, y: 7.2, width: 10 },
  { x: 7.5, y: 21.2, width: 6 },
  { x: 34.5, y: 21.2, width: 6 },
  { x: 7.5, y: 28.2, width: 9.2 },
  { x: 31.3, y: 28.2, width: 9.2 },
  { x: 7.5, y: 35.2, width: 9.2 },
];
// Together these form the letter Y
const HIGHLIGHTED_LINES = [
  { x: 7.5, y: 7.2, width: 8.5 },
  { x: 32, y: 7.2, width: 8.5 },
  { x: 12, y: 14.2, width: 8.5 },
  { x: 27.5, y: 14.2, width: 8.5 },
  { x: 16.5, y: 21.2, width: 15 },
  { x: 19.7, y: 28.2, width: 8.6 },
  { x: 19.7, y: 35.2, width: 8.6 },
];

export function BrandLogo() {
  const { boldName, restOfName } = navData.brand;

  return (
    <span className="flex items-center gap-2 text-lg leading-none tracking-tight whitespace-nowrap">
      <BrandMark />
      <span>
        <span className="font-bold">{boldName}</span> {restOfName}
      </span>
    </span>
  );
}

/** Decorative: public/favicon.png and favicon.ico show the same drawing. */
function BrandMark() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="size-7 shrink-0">
      <rect
        width="48"
        height="48"
        rx="11"
        className="fill-ink dark:fill-tile-raised"
      />
      <TextLines
        lines={PLAIN_LINES}
        className="fill-[#4a556a] dark:fill-[#566178]"
      />
      <TextLines lines={HIGHLIGHTED_LINES} className="fill-frost" />
    </svg>
  );
}

function TextLines({ lines, className }) {
  return (
    <g className={className}>
      {lines.map(({ x, y, width }) => (
        <rect
          key={`${x}-${y}`}
          x={x}
          y={y}
          width={width}
          height={LINE_HEIGHT}
          rx={LINE_RADIUS}
        />
      ))}
    </g>
  );
}
