import { site } from "@/lib/site";

// Pixel art from Kivo's CLI banner (src/cli/ui/logo.ts): each letter is one pixel, "." is empty.
const MARK = [
  ".............ij.............",
  "..........fghijlmm..........",
  "........effghijlmmno........",
  "......deeffghijlmmnopp......",
  "...abcdeeffghijlmmnoppqss...",
  ".aaabcdeeffghijlmmnoppqssst.",
  "mfbabcdeeffghijlmmnoppqssuAB",
  "nopkecdeeffghijlmmnoppqxBBBB",
  "nopqrrkeeffghijlmmnorABBBBBB",
  "nopqrttuqkfghijlmmtoBBBBBBBB",
  "...qrttuuvupiijmvBBBBBBBBBBB",
  "no...ttuuvwxxtABBBBBBBBBBBBB",
  "nopqr..uuvwxyABBaabBBBBBBBBB",
  "nopqrtt...wxyABBBbbcBBBBBBBB",
  ".opqrttuu...zABBBBBcdBBBBhiB",
  "n..qrttuuvwx..BBBBbcdBBfggiB",
  "nop...tuuvwxyABBaabBBeefgBBB",
  "nopqr...uvwxyABBBaBBBeBBBBBB",
  "nopqrttu...xyABBBBBBBBBBBBBB",
  "..pqrttuuv...ABBBBBBBBBBBB..",
  "....rttuuvwxy.BBBBBBBBBB....",
  ".......uuvwxyABBBBBBB.......",
  ".........vwxyABBBBB.........",
  "...........xzABBB...........",
];

const COLORS: Record<string, string> = {
  a: "#A7F1D7",
  b: "#9BEFD1",
  c: "#91EECD",
  d: "#88ECC9",
  e: "#79E8C2",
  f: "#68E6BA",
  g: "#5AE5B5",
  h: "#51E3B1",
  i: "#4DDFAD",
  j: "#49DAA9",
  k: "#57C8A3",
  l: "#46D6A5",
  m: "#42CEA0",
  n: "#3DC89A",
  o: "#3AC295",
  p: "#37BB91",
  q: "#34B38B",
  r: "#33AC86",
  s: "#2BAE86",
  t: "#2DA17D",
  u: "#289473",
  v: "#25896B",
  w: "#218367",
  x: "#1E7C62",
  y: "#1B755D",
  z: "#1B755C",
  A: "#1A6A54",
  B: "#153028",
};

function Mark() {
  return (
    <svg
      viewBox={`0 0 ${MARK[0].length} ${MARK.length}`}
      shapeRendering="crispEdges"
      className="w-[70px] shrink-0 sm:w-[84px]"
    >
      {MARK.flatMap((row, y) =>
        [...row].map((pixel, x) =>
          COLORS[pixel] ? (
            <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={COLORS[pixel]} />
          ) : null,
        ),
      )}
    </svg>
  );
}

export function KivoBanner({ cwd, className, style }: {
  cwd: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div className={className} style={style}>
      <div className="flex items-center gap-6 sm:gap-8">
        <Mark />
        <div className="min-w-0">
          <p>
            <span className="font-bold text-foreground">kivo</span>
            <span className="text-faint"> v{site.version}</span>
          </p>
          <p className="text-mute">a terminal coding agent</p>
          <p className="truncate text-faint">{cwd}</p>
          <p className="hidden text-faint sm:block">
            <span className="text-foreground">/help</span> for commands ·{" "}
            <span className="text-foreground">ctrl-c</span> to quit
          </p>
        </div>
      </div>
    </div>
  );
}
