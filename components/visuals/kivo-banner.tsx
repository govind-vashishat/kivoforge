import { site } from "@/lib/site";

// Kivo's banner mark (src/cli/ui/logo.ts): each letter is one pixel, "." is empty.
const MARK = [
  "aabbccdde.....",
  "abbccdeef.....",
  "bbccdeeff.....",
  "bccd..........",
  "cdde......gggg",
  "ddef......gggg",
  "deff......gggg",
  "efff......gghh",
  "..........ghhh",
  ".....ggggghhhh",
  ".....gggghhhhh",
  ".....ggghhhhhh",
];

const COLORS: Record<string, string> = {
  a: "#FBFBFC",
  b: "#F6F6F8",
  c: "#F1F2F4",
  d: "#EDEEF1",
  e: "#E9EBEE",
  f: "#E5E7EB",
  g: "#CBCED4",
  h: "#BABEC6",
};

// The CLI squeezes 14 columns into 12 rows for tall terminal cells; stretch rows back to square.
const ROW = MARK[0].length / MARK.length;

function Mark() {
  return (
    <svg
      viewBox={`0 0 ${MARK[0].length} ${MARK[0].length}`}
      shapeRendering="crispEdges"
      className="w-12 shrink-0 sm:w-14"
    >
      {MARK.flatMap((row, y) =>
        [...row].map((pixel, x) =>
          COLORS[pixel] ? (
            <rect key={`${x}-${y}`} x={x} y={y * ROW} width={1} height={ROW} fill={COLORS[pixel]} />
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
      <div className="flex items-center gap-[3ch]">
        <Mark />
        <div className="min-w-0 border-l border-border pl-[3ch]">
          <p>
            <span className="font-bold text-foreground">Kivo</span>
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
