import { addDot, DOT_RADIUS, PlaceScene, type Scene } from "./PlaceScene";

/** The wall's dot spacing, in CSS px. */
const PITCH = 3;

/** A storey's height and a panel's width, and how thick the beams and posts are, in dots. */
const STOREY = 32;
const PANEL = 20;
const BEAM = 2;

type PanelKind = "cross" | "mann" | "brace" | "window" | "plain";

/** How often each panel appears, out of the total. */
const PANEL_WEIGHTS: readonly (readonly [PanelKind, number])[] = [
  ["mann", 5],
  ["cross", 5],
  ["window", 5],
  ["brace", 3],
  ["plain", 2],
];

const PANEL_TOTAL = PANEL_WEIGHTS.reduce((sum, [, weight]) => sum + weight, 0);

/** The strongest the wall shows, so the bubbles stay the brightest thing. */
const WALL_STRENGTH = 0.85;

/** Each panel's kind, the same every time for the same panel. */
function panelKind(panel: number, storey: number): PanelKind {
  let hash = Math.imul(panel, 374761393) + Math.imul(storey, 668265263);
  hash = Math.imul(hash ^ (hash >>> 13), 1274126177);
  let pick = ((hash ^ (hash >>> 16)) >>> 0) % PANEL_TOTAL;
  for (const [kind, weight] of PANEL_WEIGHTS) {
    if (pick < weight) return kind;
    pick -= weight;
  }
  return "plain";
}

function isNear(
  x: number,
  y: number,
  [fromX, fromY]: readonly [number, number],
  [toX, toY]: readonly [number, number],
): boolean {
  const dx = toX - fromX;
  const dy = toY - fromY;
  const t = Math.max(
    0,
    Math.min(1, ((x - fromX) * dx + (y - fromY) * dy) / (dx * dx + dy * dy)),
  );
  return Math.hypot(x - fromX - t * dx, y - fromY - t * dy) < 0.75;
}

/** Whether the half-timbered wall has timber at this dot: beams, posts, then each panel's braces. */
function isTimber(column: number, row: number): boolean {
  const storey = Math.floor(row / STOREY);
  const panel = Math.floor(column / PANEL);
  const inRow = row % STOREY;
  const inColumn = column % PANEL;
  if (inRow < BEAM || inColumn < BEAM) return true;
  const x = inColumn - BEAM + 0.5;
  const y = inRow - BEAM + 0.5;
  const width = PANEL - BEAM;
  const height = STOREY - BEAM;
  const middle = width / 2;
  switch (panelKind(panel, storey)) {
    case "cross":
      return (
        isNear(x, y, [0, 0], [width, height]) ||
        isNear(x, y, [width, 0], [0, height])
      );
    case "brace":
      return (panel + storey) % 2 === 0
        ? isNear(x, y, [0, height], [width, 0])
        : isNear(x, y, [0, 0], [width, height]);
    case "mann": {
      // The Swabian "man": a post, legs braced up from the bottom corners, short arms up to the beam.
      const hip = height * 0.35;
      const shoulder = height * 0.25;
      return (
        Math.abs(x - middle) < 1 ||
        isNear(x, y, [0, height], [middle, hip]) ||
        isNear(x, y, [width, height], [middle, hip]) ||
        isNear(x, y, [middle, shoulder], [middle - width * 0.3, 0]) ||
        isNear(x, y, [middle, shoulder], [middle + width * 0.3, 0])
      );
    }
    case "window": {
      const [left, right, top, bottom] = [3, width - 3, 5, height - 8];
      const isInside = x > left && x < right && y > top && y < bottom;
      const isFrame =
        x > left - 1 &&
        x < right + 1 &&
        y > top - 1 &&
        y < bottom + 1 &&
        !isInside;
      const isMullion =
        isInside &&
        (Math.abs(x - middle - 0.5) < 0.5 ||
          Math.abs(y - (top + (bottom - top) / 3)) < 0.5);
      return isFrame || isMullion;
    }
    case "plain":
      return false;
  }
}

interface Wall {
  columns: number;
  rows: number;
  timber: Uint8Array;
  /** How strongly each dot shows this frame, and which were touched, to reset them after. */
  strength: Float32Array;
  touched: number[];
}

function makeWall(width: number, height: number): Wall {
  const columns = Math.ceil(width / PITCH) + 1;
  const rows = Math.ceil(height / PITCH) + 1;
  const timber = new Uint8Array(columns * rows);
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      timber[row * columns + column] = isTimber(column, row) ? 1 : 0;
    }
  }
  return {
    columns,
    rows,
    timber,
    strength: new Float32Array(columns * rows),
    touched: [],
  };
}

interface Bubble {
  x: number;
  y: number;
  radius: number;
  /** Rising, in px a second. */
  speed: number;
  wobble: number;
  wobbleRate: number;
  phase: number;
  /** The height it pops at, and the seconds since it started popping. */
  popAt: number;
  popped: number | undefined;
}

/** One bubble for this many square px of screen. */
const BUBBLE_AREA = 32000;

/** Streams rising from a few spots, as in a glass; this share of bubbles rise in them. */
const STREAM_COUNT = 4;
const STREAM_SHARE = 0.6;

const BUBBLE_RADIUS = { min: 2, max: 14 };
const POP_SECONDS = 0.35;

/** How far around a bubble the wall shows, in px: a base plus this much per px of its radius. */
const REVEAL = { base: 40, perRadius: 4 };

/** Where bubbles pop, as shares of the screen's height from the top. */
const POP_HEIGHT = { min: 0.04, max: 0.35 };

function makeBubble(
  streams: readonly number[],
  width: number,
  height: number,
  y: number,
): Bubble {
  const stream = streams[Math.floor(Math.random() * streams.length)];
  const radius =
    BUBBLE_RADIUS.min +
    (BUBBLE_RADIUS.max - BUBBLE_RADIUS.min) * Math.random() ** 2;
  return {
    x:
      stream !== undefined && Math.random() < STREAM_SHARE
        ? stream + (Math.random() - 0.5) * 12
        : Math.random() * width,
    y,
    radius,
    speed: 25 + radius * 5,
    wobble: 1.5 + radius * 0.4,
    wobbleRate: 2 + Math.random() * 2,
    phase: Math.random() * Math.PI * 2,
    popAt:
      height *
      (POP_HEIGHT.min + Math.random() * (POP_HEIGHT.max - POP_HEIGHT.min)),
    popped: undefined,
  };
}

function bubbleX(bubble: Bubble, seconds: number): number {
  return (
    bubble.x +
    bubble.wobble * Math.sin(seconds * bubble.wobbleRate + bubble.phase)
  );
}

/** How far a bubble is through popping, 0 (whole) to 1 (gone). */
function popProgress(bubble: Bubble): number {
  return bubble.popped === undefined
    ? 0
    : Math.min(1, bubble.popped / POP_SECONDS);
}

/** Marks the wall's dots around each bubble, strongest near it, keeping the strongest where they overlap. */
function revealWall(wall: Wall, bubbles: readonly Bubble[], seconds: number) {
  for (const bubble of bubbles) {
    const fade = 1 - popProgress(bubble);
    if (fade <= 0) continue;
    const reach = (REVEAL.base + REVEAL.perRadius * bubble.radius) * fade;
    const centreX = bubbleX(bubble, seconds);
    const fromColumn = Math.max(0, Math.floor((centreX - reach) / PITCH));
    const toColumn = Math.min(
      wall.columns - 1,
      Math.ceil((centreX + reach) / PITCH),
    );
    const fromRow = Math.max(0, Math.floor((bubble.y - reach) / PITCH));
    const toRow = Math.min(
      wall.rows - 1,
      Math.ceil((bubble.y + reach) / PITCH),
    );
    for (let row = fromRow; row <= toRow; row++) {
      for (let column = fromColumn; column <= toColumn; column++) {
        const index = row * wall.columns + column;
        if (wall.timber[index] !== 1) continue;
        const distance = Math.hypot(
          (column + 0.5) * PITCH - centreX,
          (row + 0.5) * PITCH - bubble.y,
        );
        // Full strength out to 60% of the way, then fading to nothing at the edge.
        const strength = Math.min(1, (reach - distance) / (reach * 0.4)) * fade;
        const current = wall.strength[index] ?? 0;
        if (strength <= current) continue;
        if (current === 0) wall.touched.push(index);
        wall.strength[index] = strength;
      }
    }
  }
}

/** Steps of strength the wall is drawn in (one path each). */
const STRENGTH_STEPS = 5;

function drawWall(context: CanvasRenderingContext2D, wall: Wall) {
  const paths = Array.from({ length: STRENGTH_STEPS }, () => new Path2D());
  for (const index of wall.touched) {
    const strength = wall.strength[index] ?? 0;
    wall.strength[index] = 0;
    const step = Math.min(
      STRENGTH_STEPS - 1,
      Math.ceil(strength * STRENGTH_STEPS) - 1,
    );
    const path = paths[step];
    if (path === undefined) continue;
    const x = ((index % wall.columns) + 0.5) * PITCH;
    const y = (Math.floor(index / wall.columns) + 0.5) * PITCH;
    path.moveTo(x + PITCH * DOT_RADIUS, y);
    path.arc(x, y, PITCH * DOT_RADIUS, 0, Math.PI * 2);
  }
  wall.touched.length = 0;
  paths.forEach((path, step) => {
    context.globalAlpha = ((step + 1) / STRENGTH_STEPS) * WALL_STRENGTH;
    context.fill(path);
  });
  context.globalAlpha = 1;
}

/** A bubble as a ring of dots with a glint at its top left; it swells and fades as it pops. */
function drawBubbles(
  context: CanvasRenderingContext2D,
  bubbles: readonly Bubble[],
  seconds: number,
) {
  for (const bubble of bubbles) {
    const progress = popProgress(bubble);
    if (progress >= 1) continue;
    const radius = bubble.radius * (1 + 0.6 * progress);
    const centreX = bubbleX(bubble, seconds);
    const dot = PITCH * DOT_RADIUS;
    context.globalAlpha = 1 - progress;
    context.beginPath();
    if (radius < 2.5) {
      addDot(context, centreX, bubble.y, dot * 1.3);
    } else {
      const count = Math.max(6, Math.round((Math.PI * 2 * radius) / PITCH));
      for (let step = 0; step < count; step++) {
        const angle = (step / count) * Math.PI * 2;
        addDot(
          context,
          centreX + Math.cos(angle) * radius,
          bubble.y + Math.sin(angle) * radius,
          dot,
        );
      }
      if (radius > 6) {
        addDot(context, centreX - radius * 0.45, bubble.y - radius * 0.45, dot);
      }
    }
    context.fill();
  }
  context.globalAlpha = 1;
}

function makeGermanyScene(): Scene {
  let width = 0;
  let height = 0;
  let wall: Wall | undefined;
  let streams: number[] = [];
  let bubbles: Bubble[] = [];

  return {
    resize(size) {
      ({ width, height } = size);
      wall = makeWall(width, height);
      streams = Array.from(
        { length: STREAM_COUNT },
        (_, index) =>
          ((index + 0.2 + Math.random() * 0.6) / STREAM_COUNT) * width,
      );
      bubbles = Array.from(
        { length: Math.round((width * height) / BUBBLE_AREA) },
        () => makeBubble(streams, width, height, Math.random() * height),
      );
    },
    advance(elapsed) {
      bubbles = bubbles.map((bubble) => {
        if (bubble.popped !== undefined) {
          return bubble.popped + elapsed > POP_SECONDS
            ? makeBubble(streams, width, height, height + BUBBLE_RADIUS.max)
            : { ...bubble, popped: bubble.popped + elapsed };
        }
        const y = bubble.y - bubble.speed * elapsed;
        return { ...bubble, y, popped: y < bubble.popAt ? 0 : undefined };
      });
    },
    draw(context, seconds) {
      if (wall === undefined) return;
      revealWall(wall, bubbles, seconds);
      drawWall(context, wall);
      drawBubbles(context, bubbles, seconds);
    },
  };
}

export interface GermanySceneProps {
  isShown: boolean;
}

/** Bubbles rising as in a glass of beer, each showing the half-timbered wall behind it as it passes. */
export function GermanyScene({ isShown }: GermanySceneProps) {
  return (
    <PlaceScene
      isShown={isShown}
      colour="var(--theme-place-germany-default)"
      makeScene={makeGermanyScene}
    />
  );
}
