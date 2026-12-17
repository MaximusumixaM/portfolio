import {
  readPalette,
  SpriteSheet,
  type Palette,
  type PixelArt,
} from "./pixelSprites";
import type { Scene, SceneSize } from "./PlaceScene";

/** CSS px per pixel: smaller on narrow screens. */
const SCALE = { wide: 3, narrow: 2 } as const;
const WIDE_PX = 768;
/** The ground line's height off the bottom, and the room kept at each end, in CSS px. */
const GROUND_FROM_BOTTOM_PX = 20;
const EDGE_PX = 16;
/** A grass tuft about every this many CSS px along the ground. */
const TUFT_SPACING_PX = 40;
/** How long each sway frame holds, in seconds. */
const SWAY_SECONDS = 1.1;
/** How high a hop arcs over its straight line, in pixels. */
const HOP_ARC = 6;

export interface Ground {
  width: number;
  /** Where feet stand, and the bottom, in CSS px down. */
  y: number;
  bottom: number;
  scale: number;
}

/** What a place draws with: its ground, its palette, and its sprites pre-rendered in it. */
export interface Stage {
  ground: Ground;
  palette: Palette;
  sheet: SpriteSheet;
}

export type Frames = readonly [PixelArt, ...PixelArt[]];

/** A step in a cast member's routine; `Doing` names what a pose is for, where a place needs to know. */
export type Step<Doing extends string> =
  | { kind: "walk"; to: number }
  /** A jump to `to`, landing `lift` pixels up (0 for the ground). */
  | { kind: "hop"; to: number; lift: number; seconds: number; frame: PixelArt }
  | {
      kind: "pose";
      frames: Frames;
      frameSeconds: number;
      seconds: number;
      isFacingLeft?: boolean;
      doing?: Doing;
    };

export interface Member<Doing extends string> {
  walk: Frames;
  /** How long each walking frame holds, and how fast it walks, in CSS px a second. */
  stepSeconds: number;
  speed: number;
  /** What it does next, once it has done everything it planned. */
  routine: (actor: Actor<Doing>, ground: Ground) => Step<Doing>[];
}

export interface Actor<Doing extends string> {
  member: Member<Doing>;
  x: number;
  /** Pixels above the ground, when standing on something. */
  lift: number;
  isFacingLeft: boolean;
  steps: Step<Doing>[];
  /** Seconds into the current step, and where it started. */
  into: number;
  from: { x: number; lift: number };
}

export interface Flower {
  /** Two frames it sways between. */
  frames: readonly [PixelArt, PixelArt];
  /** Its place, as a share of the way across. */
  at: number;
}

/** Something standing on the ground behind the cast, at a share of the way across. */
export interface Prop {
  art: PixelArt;
  at: number;
}

export function between(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

export function rest<Doing extends string>(
  seconds: number,
  frame: PixelArt,
): Step<Doing> {
  return { kind: "pose", frames: [frame], frameSeconds: seconds, seconds };
}

export function castMember<Doing extends string>(
  member: Member<Doing>,
  x: number,
  start: Partial<Pick<Actor<Doing>, "isFacingLeft" | "steps" | "lift">> = {},
): Actor<Doing> {
  const lift = start.lift ?? 0;
  return {
    member,
    x,
    lift,
    isFacingLeft: start.isFacingLeft ?? false,
    steps: start.steps ?? [],
    into: 0,
    from: { x, lift },
  };
}

/** What its current pose is for, if anything. */
export function doingOf<Doing extends string>(
  actor: Actor<Doing>,
): Doing | undefined {
  const step = actor.steps[0];
  return step?.kind === "pose" ? step.doing : undefined;
}

/** Clamps `x` to where `art` fits on the ground. */
function onGround(x: number, art: PixelArt, ground: Ground): number {
  const half = (art.width * ground.scale) / 2 + EDGE_PX;
  return Math.max(half, Math.min(ground.width - half, x));
}

function begin<Doing extends string>(actor: Actor<Doing>) {
  actor.into = 0;
  actor.from = { x: actor.x, lift: actor.lift };
}

function finish<Doing extends string>(actor: Actor<Doing>) {
  actor.steps.shift();
  begin(actor);
}

function act<Doing extends string>(
  actor: Actor<Doing>,
  elapsed: number,
  ground: Ground,
) {
  if (actor.steps.length === 0) {
    actor.steps = actor.member.routine(actor, ground);
    begin(actor);
  }
  const step = actor.steps[0];
  if (step === undefined) return;
  actor.into += elapsed;
  switch (step.kind) {
    case "walk": {
      const to = onGround(step.to, actor.member.walk[0], ground);
      const gap = to - actor.x;
      const move = actor.member.speed * elapsed;
      if (Math.abs(gap) <= move) {
        actor.x = to;
        finish(actor);
        return;
      }
      actor.isFacingLeft = gap < 0;
      actor.x += Math.sign(gap) * move;
      return;
    }
    case "hop": {
      const done = Math.min(1, actor.into / step.seconds);
      const { from } = actor;
      if (step.to !== from.x) actor.isFacingLeft = step.to < from.x;
      actor.x = from.x + (step.to - from.x) * done;
      actor.lift =
        from.lift +
        (step.lift - from.lift) * done +
        HOP_ARC * 4 * done * (1 - done);
      if (done === 1) {
        actor.lift = step.lift;
        finish(actor);
      }
      return;
    }
    case "pose": {
      if (step.isFacingLeft !== undefined) {
        actor.isFacingLeft = step.isFacingLeft;
      }
      if (actor.into >= step.seconds) finish(actor);
    }
  }
}

/** The frame it shows now. */
function frameOf<Doing extends string>(actor: Actor<Doing>): PixelArt {
  const step = actor.steps[0];
  if (step?.kind === "hop") return step.frame;
  const frames = step?.kind === "pose" ? step.frames : actor.member.walk;
  const frameSeconds =
    step?.kind === "pose" ? step.frameSeconds : actor.member.stepSeconds;
  return (
    frames[Math.floor(actor.into / frameSeconds) % frames.length] ?? frames[0]
  );
}

function stageFor(size: SceneSize): Stage {
  const scale = size.width >= WIDE_PX ? SCALE.wide : SCALE.narrow;
  const palette = readPalette(size.colour);
  return {
    ground: {
      width: size.width,
      y: size.height - GROUND_FROM_BOTTOM_PX,
      bottom: size.height,
      scale,
    },
    palette,
    sheet: new SpriteSheet(palette, scale, size.ratio),
  };
}

/** The ground: light from the line feet stand on to the bottom (hiding what falls behind it), with tufts of grass. */
function drawGround(context: CanvasRenderingContext2D, stage: Stage) {
  const { ground, palette } = stage;
  const { scale } = ground;
  context.fillStyle = palette[0];
  context.fillRect(0, ground.y, ground.width, ground.bottom - ground.y);
  context.fillStyle = palette[1];
  for (let x = TUFT_SPACING_PX / 2; x < ground.width; x += TUFT_SPACING_PX) {
    const left = Math.round((x + Math.sin(x) * 12) / scale) * scale;
    context.fillRect(left, ground.y - scale, scale, scale);
    context.fillRect(left + scale * 2, ground.y - scale * 2, scale, scale * 2);
    context.fillRect(left + scale * 4, ground.y - scale, scale, scale);
  }
}

/** Fills one pixel of the ground's grid. */
export function fillPixel(
  context: CanvasRenderingContext2D,
  ground: Ground,
  x: number,
  y: number,
) {
  const { scale } = ground;
  context.fillRect(
    Math.round(x / scale) * scale,
    Math.round(y / scale) * scale,
    scale,
    scale,
  );
}

export interface GroundCast<Doing extends string> {
  flowers: readonly Flower[];
  props: readonly Prop[];
  /** The cast where they start. */
  castOn: (ground: Ground) => Actor<Doing>[];
  /** Anything else that moves, after the cast has. */
  advance?: (
    elapsed: number,
    actors: readonly Actor<Doing>[],
    ground: Ground,
  ) => void;
  /** Anything else to draw, over the cast. */
  draw?: (
    context: CanvasRenderingContext2D,
    stage: Stage,
    actors: readonly Actor<Doing>[],
    seconds: number,
  ) => void;
}

/** A place's ground as a scene: the ground, its flowers swaying, its props, and its cast going about their routines. */
export function groundScene<Doing extends string>(
  cast: GroundCast<Doing>,
): Scene {
  let stage: Stage | undefined;
  let actors: Actor<Doing>[] = [];

  return {
    resize(size) {
      const isFirst = stage === undefined;
      stage = stageFor(size);
      if (isFirst) actors = cast.castOn(stage.ground);
    },
    advance(elapsed) {
      if (stage === undefined) return;
      for (const actor of actors) act(actor, elapsed, stage.ground);
      cast.advance?.(elapsed, actors, stage.ground);
    },
    draw(context, seconds) {
      if (stage === undefined) return;
      const { ground, sheet } = stage;
      drawGround(context, stage);
      for (const [index, { frames, at }] of cast.flowers.entries()) {
        const sway = Math.floor(seconds / SWAY_SECONDS + index * 0.37) % 2;
        sheet.draw(
          context,
          frames[sway] ?? frames[0],
          at * ground.width,
          ground.y,
        );
      }
      for (const { art, at } of cast.props) {
        sheet.draw(context, art, at * ground.width, ground.y);
      }
      for (const actor of actors) {
        sheet.draw(
          context,
          frameOf(actor),
          actor.x,
          ground.y - actor.lift * ground.scale,
          { isMirrored: actor.isFacingLeft },
        );
      }
      cast.draw?.(context, stage, actors, seconds);
    },
  };
}
