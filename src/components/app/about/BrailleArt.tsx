import { useEffect, useRef } from "react";

import { cn } from "@/components/lib/utils";

/** Braille text art as the dots it raises, on a grid two dots wide and four tall per character. */
export interface BrailleDots {
  columns: number;
  rows: number;
  points: readonly (readonly [number, number])[];
}

const BRAILLE_BLANK = 0x2800;

// A braille character's eight dots by bit: 1–3 down the left, 4–6 down the right, then 7 and 8 under them.
const DOT_OFFSETS = [
  [0, 0],
  [0, 1],
  [0, 2],
  [1, 0],
  [1, 1],
  [1, 2],
  [0, 3],
  [1, 3],
] as const;

interface BrailleDotsOptions {
  /** Raise the spots the art leaves out inside a shape (on unless the gaps are meant). */
  shouldFillHoles?: boolean;
}

export function brailleDots(
  art: string,
  { shouldFillHoles = true }: BrailleDotsOptions = {},
): BrailleDots {
  const lines = art.split("\n").map((line) => Array.from(line));
  const points = lines.flatMap((characters, row) =>
    characters.flatMap((character, column) => {
      const bits = (character.codePointAt(0) ?? BRAILLE_BLANK) - BRAILLE_BLANK;
      if (bits <= 0 || bits > 0xff) return [];
      return DOT_OFFSETS.flatMap(([dx, dy], bit) =>
        ((bits >> bit) & 1) === 1
          ? [[column * 2 + dx, row * 4 + dy] as const]
          : [],
      );
    }),
  );
  const columns = Math.max(...lines.map((characters) => characters.length)) * 2;
  const rows = lines.length * 4;
  return {
    columns,
    rows,
    points: shouldFillHoles ? [...points, ...findHoles(points)] : points,
  };
}

/** An empty spot with at least this many of its eight neighbours raised is a hole in the art. */
const HOLE_NEIGHBOURS = 6;

/** The dots the art leaves out inside a shape (they'd show as holes in it), to fill in. */
function findHoles(
  points: readonly (readonly [number, number])[],
): (readonly [number, number])[] {
  const key = (x: number, y: number) => `${String(x)},${String(y)}`;
  const raised = new Set(points.map(([x, y]) => key(x, y)));
  const around = [-1, 0, 1].flatMap((dy) =>
    [-1, 0, 1].flatMap((dx) =>
      dx === 0 && dy === 0 ? [] : [[dx, dy] as const],
    ),
  );
  const candidates = new Map<string, readonly [number, number]>();
  for (const [x, y] of points) {
    for (const [dx, dy] of around) {
      const spot = [x + dx, y + dy] as const;
      if (!raised.has(key(...spot))) candidates.set(key(...spot), spot);
    }
  }
  return [...candidates.values()].filter(
    ([x, y]) =>
      around.filter(([dx, dy]) => raised.has(key(x + dx, y + dy))).length >=
      HOLE_NEIGHBOURS,
  );
}

/** A dot's radius, as a share of the grid's spacing: small and spaced, as a braille font sets them. */
const DOT_RADIUS = 0.3;

/** The grid spacing, in device pixels, below which the dots are too small to draw round. */
const MIN_DOT_GRID_PX = 3;

export interface BrailleArtProps {
  dots: BrailleDots;
  className?: string;
  /** Size it by one side (its height, say); the other follows from the art's proportions. */
  style?: React.CSSProperties;
}

/**
 * Braille text art drawn as its dots, in the element's text colour: sharp at any size, and the
 * same everywhere (a font's braille varies, and some draw the unraised dots too).
 */
export function BrailleArt({ dots, className, style }: BrailleArtProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (canvas === null || context === null || context === undefined) return;

    function draw() {
      if (canvas === null || context === null || context === undefined) return;
      const ratio = window.devicePixelRatio;
      canvas.width = Math.round(canvas.clientWidth * ratio);
      canvas.height = Math.round(canvas.clientHeight * ratio);
      const cell = canvas.width / dots.columns;
      context.fillStyle = getComputedStyle(canvas).color;
      const radius = cell * DOT_RADIUS;
      // Too small to draw as round dots (they'd come out heavier than they are), each spot is
      // filled faintly instead, as much as its dot would cover: the same airy density.
      if (cell < MIN_DOT_GRID_PX) {
        context.globalAlpha = Math.PI * DOT_RADIUS * DOT_RADIUS;
        for (const [x, y] of dots.points) {
          context.fillRect(x * cell, y * cell, cell, cell);
        }
        return;
      }
      context.globalAlpha = 1;
      context.beginPath();
      for (const [x, y] of dots.points) {
        const centreX = (x + 0.5) * cell;
        const centreY = (y + 0.5) * cell;
        context.moveTo(centreX + radius, centreY);
        context.arc(centreX, centreY, radius, 0, Math.PI * 2);
      }
      context.fill();
    }

    const observer = new ResizeObserver(draw);
    observer.observe(canvas);
    const scheme = window.matchMedia("(prefers-color-scheme: dark)");
    scheme.addEventListener("change", draw);
    return () => {
      observer.disconnect();
      scheme.removeEventListener("change", draw);
    };
  }, [dots]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn("block", className)}
      style={{
        aspectRatio: `${String(dots.columns)} / ${String(dots.rows)}`,
        ...style,
      }}
    />
  );
}
