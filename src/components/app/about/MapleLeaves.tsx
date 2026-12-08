import { BrailleArt, brailleDots, type BrailleDots } from "./BrailleArt";

import { cn } from "@/components/lib/utils";

// Maple leaves in braille text art (from emojicombos.com), drawn in Canada's red.

/** A small leaf with a curling stem; one of the two that fall. */
const SMALL_LEAF = [
  "⠀⠀⠀⠀⠀⠀⠀⣶⣄⠀⠀⢀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
  "⠀⠀⠀⠀⠀⠀⢸⣿⣿⣷⣴⣿⡄⠀⠀⠀⠀⠀⢀⡀⠀",
  "⠀⠀⠀⠀⠰⣶⣾⣿⣿⣿⣿⣿⡇⠀⢠⣷⣤⣶⣿⡇⠀",
  "⠀⠀⠀⠀⠀⠙⣿⣿⣿⣿⣿⣿⣿⣀⣿⣿⣿⣿⣿⣧⣀",
  "⠀⠀⠀⣷⣦⣀⠘⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⠃",
  "⢲⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⡿⠁⠀",
  "⠀⠙⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⡟⠁⠀⠀",
  "⠀⠚⠻⢿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⡿⠿⠿⠂⠀⠀",
  "⠀⠀⠀⠀⠀⠉⠙⢻⣿⣿⡿⠛⠉⡇⠀⠀⠀⠀⠀⠀⠀",
  "⠀⠀⠀⠀⠀⠀⠀⠘⠋⠁⠀⠀⠀⠸⡄⠀⠀⠀⠀⠀⠀",
  "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢳⡀⠀⠀⠀⠀⠀",
].join("\n");

/** A ragged, notched leaf; the other that falls. */
const NOTCHED_LEAF = [
  "⠀⠀⠀⠀⠀⠀⠀⠀⣇⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
  "⠀⠀⠀⠀⠀⠀⠀⢲⣿⣶⠁⠀⠀⠀⠀⠀⠀⠀⠀",
  "⠀⠀⠀⢀⠀⠀⢤⣼⣿⣿⣶⡔⠀⠀⢠⠀⢀⣠⠀",
  "⠈⢳⣶⣼⣷⡀⠈⣿⣿⣿⡿⣇⢀⣰⣿⣿⣿⡁⠀",
  "⠀⠒⢿⣿⣿⣻⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣏⠁⠀",
  "⠀⠀⠼⠿⠯⣿⣟⣿⣿⣽⣿⣿⣿⣿⠟⠛⠉⠀⠀",
  "⠀⠀⠀⣤⣶⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣯⡀⠀",
  "⠀⠔⠚⠛⢿⣿⣿⣿⣿⠿⠿⣿⣿⡿⠿⢏⠁⠈⠉",
  "⠀⠀⠀⠀⠁⠀⠸⠋⠀⢠⠀⠀⠈⠃⠀⠀⠀⠀⠀",
  "⠀⠀⠀⠀⠀⠀⠀⠀⠀⣼⠀⠀⠀⠀⠀⠀⠀⠀⠀",
].join("\n");

const SMALL_LEAF_DOTS = brailleDots(SMALL_LEAF);
const NOTCHED_LEAF_DOTS = brailleDots(NOTCHED_LEAF);

const CANADA_RED = { color: "var(--theme-place-canada-default)" };

interface FallingLeaf {
  id: number;
  dots: BrailleDots;
  /** Across the screen, as a percentage. */
  left: number;
  /** Its height, in rem. */
  height: number;
  fallSeconds: number;
  swaySeconds: number;
  /** How far it drifts either side, in px, and how far it tips, in degrees. */
  sway: number;
  tilt: number;
  /** Its resting angle, and whether it's turned over. */
  angle: number;
  isFlipped: boolean;
  /** Into its fall already, so they're spread down the screen from the start. */
  offset: number;
}

/** A seeded random sequence, so the server's render and the browser's match. */
function seededRandom(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const LEAF_COUNT = 20;

/** The smallest and biggest a falling leaf stands, in rem. */
const LEAF_HEIGHT = { min: 1, max: 7 };

const FALLING_LEAVES: readonly FallingLeaf[] = (() => {
  const random = seededRandom(1867);
  const between = (low: number, high: number) => low + random() * (high - low);
  return Array.from({ length: LEAF_COUNT }, (_, id) => {
    const depth = random();
    return {
      id,
      dots: id % 2 === 0 ? SMALL_LEAF_DOTS : NOTCHED_LEAF_DOTS,
      // Spread evenly across, then jostled, so they don't clump.
      left: ((id + between(0, 1)) / LEAF_COUNT) * 100,
      height: LEAF_HEIGHT.min + depth * (LEAF_HEIGHT.max - LEAF_HEIGHT.min),
      // The nearer (bigger) ones fall faster and drift further.
      fallSeconds: 32 - depth * 16,
      swaySeconds: between(3, 6),
      sway: (0.4 + depth * 0.6) * between(20, 70),
      tilt: between(15, 40),
      angle: between(-60, 60),
      isFlipped: random() < 0.5,
      offset: random(),
    };
  });
})();

export interface FallingMapleLeavesProps {
  isShown: boolean;
}

/**
 * Leaves drifting down the page behind everything (the slides, and the globe in its canvas above),
 * while the story is on Canada. Each falls straight down while it sways and tips from side to side;
 * with reduced motion they hold still where they are.
 */
export function FallingMapleLeaves({ isShown }: FallingMapleLeavesProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 overflow-hidden transition-[opacity,visibility] duration-700",
        isShown ? "visible opacity-100" : "invisible opacity-0",
      )}
      style={CANADA_RED}
    >
      {FALLING_LEAVES.map((leaf) => (
        <div
          key={leaf.id}
          className="absolute top-0 animate-leaf-fall motion-reduce:[animation-play-state:paused]"
          style={{
            left: `${String(leaf.left)}%`,
            animationDuration: `${String(leaf.fallSeconds)}s`,
            animationDelay: `${String(-leaf.offset * leaf.fallSeconds)}s`,
          }}
        >
          <div
            className="animate-leaf-sway motion-reduce:[animation-play-state:paused]"
            style={{
              "--sway": `${String(leaf.sway)}px`,
              "--tilt": `${String(leaf.tilt)}deg`,
              animationDuration: `${String(leaf.swaySeconds)}s`,
              animationDelay: `${String(-leaf.offset * leaf.swaySeconds)}s`,
            }}
          >
            <BrailleArt
              dots={leaf.dots}
              style={{
                height: `${String(leaf.height)}rem`,
                rotate: `${String(leaf.angle)}deg`,
                scale: leaf.isFlipped ? "-1 1" : undefined,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
