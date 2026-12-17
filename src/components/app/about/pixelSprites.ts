/** The band along the bottom kept for each place's cast: at least `px`, or `share` of the height. */
export const GROUND = { px: 96, share: 0.14 } as const;

export function groundHeight(height: number): number {
  return Math.max(GROUND.px, height * GROUND.share);
}

/** The four shades: clear, then light, mid and ink. */
type Shade = 0 | 1 | 2 | 3;

const SHADE_OF: Readonly<Record<string, Shade>> = {
  ".": 0,
  o: 1,
  x: 2,
  "#": 3,
};

export interface PixelArt {
  width: number;
  height: number;
  /** A shade per pixel, row by row. */
  pixels: readonly Shade[];
}

/** Pixel art from rows of `.` (clear), `o` (light), `x` (mid) and `#` (ink). */
export function pixelArt(rows: readonly string[]): PixelArt {
  const width = Math.max(...rows.map((row) => row.length));
  return {
    width,
    height: rows.length,
    pixels: rows.flatMap((row) =>
      Array.from(
        { length: width },
        (_unused, x) => SHADE_OF[row[x] ?? "."] ?? 0,
      ),
    ),
  };
}

type Rgb = readonly [number, number, number];

const RGB_FUNCTION = /^rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)/;
const SRGB_FUNCTION = /^color\(srgb ([\d.e-]+) ([\d.e-]+) ([\d.e-]+)/;

/** A CSS colour (custom properties and mixes included) as the browser resolves it, 0–255 per channel. */
function resolveRgb(colour: string): Rgb {
  const probe = document.createElement("span");
  probe.style.display = "none";
  probe.style.color = colour;
  document.body.append(probe);
  const value = getComputedStyle(probe).color;
  probe.remove();
  const rgb = RGB_FUNCTION.exec(value);
  if (rgb !== null) return [Number(rgb[1]), Number(rgb[2]), Number(rgb[3])];
  const srgb = SRGB_FUNCTION.exec(value);
  if (srgb !== null) {
    return [
      Number(srgb[1]) * 255,
      Number(srgb[2]) * 255,
      Number(srgb[3]) * 255,
    ];
  }
  throw new Error(`Couldn't read the colour ${colour} (${value})`);
}

function toCss([red, green, blue]: Rgb): string {
  return `rgb(${String(Math.round(red))}, ${String(Math.round(green))}, ${String(Math.round(blue))})`;
}

function mix(from: Rgb, to: Rgb, share: number): string {
  return toCss([
    from[0] + (to[0] - from[0]) * share,
    from[1] + (to[1] - from[1]) * share,
    from[2] + (to[2] - from[2]) * share,
  ]);
}

/** How far the light shade comes off the page towards the colour, and the ink off the colour towards the text. */
const LIGHT_SHARE = 0.3;
const INK_SHARE = 0.65;

/** Light, mid and ink, as CSS colours: a Game Boy's shades, from the place's colour. */
export type Palette = readonly [string, string, string];

export function readPalette(colour: string): Palette {
  const place = resolveRgb(colour);
  const page = resolveRgb("var(--color-background-default)");
  const text = resolveRgb("var(--color-foreground-default)");
  return [
    mix(page, place, LIGHT_SHARE),
    toCss(place),
    mix(place, text, INK_SHARE),
  ];
}

/** Each piece of art drawn once at a scale, in a palette, to copy from. */
export class SpriteSheet {
  private readonly drawn = new Map<PixelArt, HTMLCanvasElement>();

  constructor(
    private readonly palette: Palette,
    /** CSS px per pixel. */
    readonly scale: number,
    private readonly ratio: number,
  ) {}

  private render(art: PixelArt): HTMLCanvasElement {
    const canvas = document.createElement("canvas");
    canvas.width = Math.ceil(art.width * this.scale * this.ratio);
    canvas.height = Math.ceil(art.height * this.scale * this.ratio);
    const context = canvas.getContext("2d");
    if (context === null) throw new Error("Expected a 2D canvas for a sprite");
    context.scale(this.ratio * this.scale, this.ratio * this.scale);
    for (const [index, colour] of this.palette.entries()) {
      context.fillStyle = colour;
      art.pixels.forEach((shade, pixel) => {
        if (shade !== index + 1) return;
        context.fillRect(
          pixel % art.width,
          Math.floor(pixel / art.width),
          1,
          1,
        );
      });
    }
    return canvas;
  }

  /** Draws `art` with its bottom centre at (`x`, `y`), in CSS px, snapped to its pixels; mirrored if asked. */
  draw(
    context: CanvasRenderingContext2D,
    art: PixelArt,
    x: number,
    y: number,
    { isMirrored = false }: { isMirrored?: boolean } = {},
  ) {
    let canvas = this.drawn.get(art);
    if (canvas === undefined) {
      canvas = this.render(art);
      this.drawn.set(art, canvas);
    }
    const width = art.width * this.scale;
    const height = art.height * this.scale;
    const left = Math.round((x - width / 2) / this.scale) * this.scale;
    const top = Math.round((y - height) / this.scale) * this.scale;
    context.imageSmoothingEnabled = false;
    if (!isMirrored) {
      context.drawImage(canvas, left, top, width, height);
      return;
    }
    context.save();
    context.translate(left + width, top);
    context.scale(-1, 1);
    context.drawImage(canvas, 0, 0, width, height);
    context.restore();
  }
}
