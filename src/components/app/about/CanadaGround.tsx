import {
  between,
  castMember,
  doingOf,
  fillPixel,
  groundScene,
  rest,
  type Actor,
  type Flower,
  type Ground,
  type Member,
  type Prop,
  type Stage,
} from "./groundCast";
import { pixelArt } from "./pixelSprites";
import { PlaceScene, type Scene } from "./PlaceScene";

const BEAVER_WALK_1 = pixelArt([
  "..........##..............",
  "........##oo#####.........",
  ".......#ooooooooo####.....",
  "......#oooxxoooooo####....",
  "......#oxxxxxxxxx#oooo#...",
  "......#xxxxxxxxxx#xxx#o##.",
  "..#####xxxxxxxxxx#xxxxx##.",
  ".#x#x##xxxxxxxxxx#xxxx#...",
  "#x#x#x##xxxxxxxxxx####oo..",
  "##x#x#x##xxxxxxxx###......",
  ".##x#x##############......",
  "..#####...###....###......",
]);
const BEAVER_WALK_2 = pixelArt([
  "..........##..............",
  "........##oo#####.........",
  ".......#ooooooooo####.....",
  "......#oooxxoooooo####....",
  "......#oxxxxxxxxx#oooo#...",
  "......#xxxxxxxxxx#xxx#o##.",
  "..#####xxxxxxxxxx#xxxxx##.",
  ".#x#x##xxxxxxxxxx#xxxx#...",
  "#x#x#x##xxxxxxxxxx####oo..",
  "##x#x#x##xxxxxxxx#........",
  ".##x#x############........",
  "..#####.....######........",
]);
const BEAVER_NIBBLE_1 = pixelArt([
  "..........##..............",
  "........##oo#####.........",
  ".......#ooooooooo####.....",
  "......#oooxxoooooo####....",
  "......#oxxxxxxxxx#oooo#...",
  "......#xxxxxxxxxx#xxx#o##.",
  "..#####xxxxxxxxxx#xxxxx##.",
  ".#x#x##xxxxxxxxxx#xxxx#...",
  "#x#x#x##xxxxxxxxxx####oo..",
  "##x#x#x##xxxxxxxx###......",
  ".##x#x##############......",
  "..#####...###....###......",
]);
const BEAVER_NIBBLE_2 = pixelArt([
  "..........##..............",
  "........##oo#####.........",
  ".......#ooooooooo#........",
  "......#oooxxoooooo###.....",
  "......#oxxxxxxxxxo####....",
  "......#xxxxxxxxxx#oooo#...",
  "..#####xxxxxxxxxx#xxx#o##.",
  ".#x#x##xxxxxxxxxx#xxxxx##.",
  "#x#x#x##xxxxxxxxx#xxxx#...",
  "##x#x#x##xxxxxxxx#####oo..",
  ".##x#x##############......",
  "..#####...###....###......",
]);
const BEAR_WALK_1 = pixelArt([
  ".................######..##.......",
  "............#####oooooo##xx#......",
  "........####oooooooooooo######....",
  ".......#oooooooooxxxxxxo#ooooo#...",
  ".....##oooooxxxxxxxxxxx#oxxx#xo#..",
  ".....#ooxxxxxxxxxxxxxxx#xxxxxxxo##",
  "....#ooxxxxxxxxxxxxxxxx#xxxxxxxxo#",
  "....#oxxxxxxxxxxxxxxxxxx#xxxxx####",
  "....#xxxxxxxxxxxxxxxxxxxx#####....",
  ".....#xxxxxxxxxxxxxxxxxx##........",
  ".....#####xxxxxxxxx#######........",
  "......#xx#xxxxxxxxx#xx####........",
  "......#xx###xxxxxx##xx####........",
  "......#xx#########.#xx####........",
  "......#xx####......#xx####........",
  "......#xx####......#xx####........",
  "......####.........####...........",
]);
const BEAR_WALK_2 = pixelArt([
  ".................######..##.......",
  "............#####oooooo##xx#......",
  "........####oooooooooooo######....",
  ".......#oooooooooxxxxxxo#ooooo#...",
  ".....##oooooxxxxxxxxxxx#oxxx#xo#..",
  ".....#ooxxxxxxxxxxxxxxx#xxxxxxxo##",
  "....#ooxxxxxxxxxxxxxxxx#xxxxxxxxo#",
  "....#oxxxxxxxxxxxxxxxxxx#xxxxx####",
  "....#xxxxxxxxxxxxxxxxxxxx#####....",
  ".....#xxxxxxxxxxxxxxxxxx##........",
  ".....#####xxxxxxxxx#######........",
  "......#xx#xxxxxxxxx#xx####........",
  "......#xx###xxxxxx##xx####........",
  "......#xx#########.#xx####........",
  "......#xx####......#xx####........",
  "......#######......#######........",
  ".........####.........####........",
]);
const BEAR_SNIFF = pixelArt([
  ".................######...........",
  "............#####oooooo##.........",
  "........####oooooooooooo#.........",
  ".......#oooooooooxxxxxxoo##.......",
  ".....##oooooxxxxxxxxxxxxo####.....",
  ".....#ooxxxxxxxxxxxxxxxx##ooo##...",
  "....#ooxxxxxxxxxxxxxxxx#ooxxxoo#..",
  "....#oxxxxxxxxxxxxxxxxx#xxxx#xxo##",
  "....#xxxxxxxxxxxxxxxxxx#xxxxxxxxo#",
  ".....#xxxxxxxxxxxxxxxxx#xxxxxxx###",
  ".....#####xxxxxxxxx#######xxx##...",
  "......#xx#xxxxxxxxx#xx#######.....",
  "......#xx###xxxxxx##xx####........",
  "......#xx#########.#xx####........",
  "......#xx####......#xx####........",
  "......#xx####......#xx####........",
  "......####.........####...........",
]);
const BEAR_SIT = pixelArt([
  "................##................",
  "................####..............",
  "................##oo##............",
  "...............#ooxxoo#...........",
  "...............#xxxx#xo###........",
  "............####xxxxxxxoo#........",
  "..........##ooo#xxxxxx####........",
  ".........#oooooo##xx##............",
  "........#oooxxxxxx##xo#...........",
  ".......#ooxxxxxxxxxxxo#...........",
  ".......#oxxxxxxxxxx###............",
  "......#oxxxxxxxxxxx#x#............",
  "......#oxxxxxxxxxxx#x#............",
  "......#xxxxxxxxxxxx#x#............",
  ".......#xxxxxxxxxxx#x#............",
  ".......#xxxxxxxxxxx###............",
  "........#xxxxxxx#######...........",
  ".........#xxxxxx#xxxxx#...........",
  ".........###xxxx#xxxxx#...........",
  ".........##############...........",
]);
const BEAR_EAT = pixelArt([
  ".................######...........",
  "............#####oooooo####.......",
  "........####oooooooooooo#xx#......",
  ".......#oooooooooxxxxxxoo#####....",
  ".....##oooooxxxxxxxxxxxx#ooooo#...",
  ".....#ooxxxxxxxxxxxxxxx#oxxx#xo#..",
  "....#ooxxxxxxxxxxxxxxxx#xxxxxxxo##",
  "....#oxxxxxxxxxxxxxxxxx#xxx#####o#",
  "....#xxxxxxxxxxxxxxxxxxx#x#x#xoo##",
  ".....#xxxxxxxxxxxxxxxxxx##xx####..",
  ".....#####xxxxxxxxxxxxx##xx#......",
  "......#xx#xxxxxxxxxxxx##xx#.......",
  "......#xx###xxxxxx#####xx#........",
  "......#xx#########...#xx##........",
  "......#xx####........#x###........",
  "......#xx####........#####........",
  "......####............####........",
]);
const GOOSE_WALK_1 = pixelArt([
  "..............####....",
  ".............######...",
  ".............##o#####.",
  "..............#oo#....",
  "..............##......",
  "..............##......",
  "..............##......",
  "..............##......",
  "..............##......",
  "........####..##......",
  "...#####xxxx####......",
  ".##xxxxxxxxxxxx#......",
  ".###xxxxxxxxxxx#......",
  "....#xxxxxxxxxx#......",
  "....####xxx###x#......",
  "....#xxx###xxxx#......",
  ".....##oooooo##.......",
  ".......######.........",
  "........#...#.........",
  "........#...#.........",
  "........##..##........",
]);
const GOOSE_WALK_2 = pixelArt([
  "..............####....",
  ".............######...",
  ".............##o#####.",
  "..............#oo#....",
  "..............##......",
  "..............##......",
  "..............##......",
  "..............##......",
  "..............##......",
  "........####..##......",
  "...#####xxxx####......",
  ".##xxxxxxxxxxxx#......",
  ".###xxxxxxxxxxx#......",
  "....#xxxxxxxxxx#......",
  "....####xxx###x#......",
  "....#xxx###xxxx#......",
  ".....##oooooo##.......",
  ".......######.........",
  ".........#.#..........",
  ".........#.#..........",
  ".........####.........",
]);
const GOOSE_PECK = pixelArt([
  "........####..........",
  "...#####xxxx###.......",
  ".##xxxxxxxxxxx##......",
  ".###xxxxxxxxxxx##.....",
  "....#xxxxxxxxxx###....",
  "....####xxx###x#.##...",
  "....#xxx###xxxx#..##..",
  ".....##oooooo##...###.",
  ".......######....##o##",
  "........#...#.....###.",
  "........#...#.........",
  "........##..##........",
]);
const GOOSE_HONK = pixelArt([
  "..............####....",
  ".............######..#",
  ".............##o####..",
  "..............#oo#.#..",
  "..............##....#.",
  "..............##......",
  "..............##......",
  "..............##......",
  "..............##......",
  "........####..##......",
  "...#####xxxx####......",
  ".##xxxxxxxxxxxx#......",
  ".###xxxxxxxxxxx#......",
  "....#xxxxxxxxxx#......",
  "....####xxx###x#......",
  "....#xxx###xxxx#......",
  ".....##oooooo##.......",
  ".......######.........",
  "........#...#.........",
  "........#...#.........",
  "........##..##........",
]);
const LOG = pixelArt([
  "......................#...",
  "########....##########o##.",
  "#ooooooo####oooooooo#ooo#.",
  "#xxxxxxxxxxxxxxxxxxx#oox#.",
  "#xx#xxxx#xxxx#xxx#xx#o#o#.",
  "#xxx#xxxx#xxxx#xxx#x#oxo#.",
  "######################o##.",
  "......................#...",
]);
const HIVE = pixelArt([
  "........##........",
  ".....########.....",
  "....#oooxxooo#....",
  "...#oxxxxxxxxo#...",
  "..##############..",
  "..#xxxxxxxxxxxx#..",
  ".#oxxxxxxxxxxxxo#.",
  ".#######xx#######.",
  ".#xxxxxx##xxxxxx#.",
  "#oxxxxxx##xxxxxxo#",
  "##################",
  "....##########....",
  "....#oooooooo#....",
  "....#xxxxxxxx#....",
  "....#x#xx#xx##....",
  "....#x#xx#xx##....",
  "....#xxxxxxxx#....",
  "....##########....",
]);
const POPPY_1 = pixelArt([
  "...##.##...",
  ".##oo#oo##.",
  ".#ox###xo#.",
  ".#xxx#xxx#.",
  "..#######..",
  ".....#.....",
  ".....#.....",
  ".....#.....",
  ".....####..",
  ".....####..",
  "..####.....",
  ".....#.....",
  ".....#.....",
  ".....#.....",
]);
const POPPY_2 = pixelArt([
  "....##.##..",
  "..##oo#oo##",
  "..#ox###xo#",
  "..#xxx#xxx#",
  "...#######.",
  "......#....",
  "......#....",
  "......#....",
  ".....####..",
  ".....####..",
  "..####.....",
  ".....#.....",
  ".....#.....",
  ".....#.....",
]);
const DOGWOOD_1 = pixelArt([
  "......#.......###...",
  ".....#o#......#o#...",
  "....##o##...#######.",
  "...#o#xxo#..#o#xxo#.",
  "...#o#xxo#..###xx##.",
  "....##o##.....#o#...",
  ".....#o#.....####...",
  "....#.##...##.......",
  "..##x###.##..#......",
  "....#...#..##x##....",
  "........#....#......",
  "........#...........",
  ".........#..........",
  ".........#..........",
  ".........#..........",
]);
const DOGWOOD_2 = pixelArt([
  ".......#.......###..",
  "......#o#......#o#..",
  ".....##o##...#######",
  "....#o#xxo#..#o#xxo#",
  "....#o#xxo#..###xx##",
  ".....##o##.....#o#..",
  "......#o#....#####..",
  "....#..#...##.......",
  "..##x###.##..#......",
  "....#...#..##x##....",
  "........#....#......",
  "........#...........",
  ".........#..........",
  ".........#..........",
  ".........#..........",
]);
const FERN_1 = pixelArt([
  "....##.x.......x.##....",
  ".....##.........##.....",
  "......x#x.....x#x......",
  ".......##.x.x.##.......",
  "...x.x..##...##..x.x...",
  "..###x.x.#.x.#.x.x###..",
  ".....###.x#.#x.###.....",
  ".......####.####.......",
  ".........#####.........",
  "...........#...........",
]);
const FERN_2 = pixelArt([
  ".....##................",
  "......#.x..............",
  ".......#.x......x.##...",
  "........#.....x.##.....",
  "........#.x..x.##......",
  "..##x.x..#....#........",
  "....###.x##x.#.x.x.x...",
  "......##.x#.#x.x#####..",
  "........###.####.......",
  ".........#####.........",
  "...........#...........",
]);

/** The beaver's log and the bear's beehive, as shares of the way across. */
const LOG_AT = 0.2;
const HIVE_AT = 0.88;

const POPPY: Flower["frames"] = [POPPY_1, POPPY_2];
const DOGWOOD: Flower["frames"] = [DOGWOOD_1, DOGWOOD_2];
const FERN: Flower["frames"] = [FERN_1, FERN_2];

const FLOWERS: readonly Flower[] = [
  { frames: FERN, at: 0.03 },
  { frames: POPPY, at: 0.08 },
  { frames: POPPY, at: 0.1 },
  { frames: DOGWOOD, at: 0.34 },
  { frames: POPPY, at: 0.42 },
  { frames: FERN, at: 0.5 },
  { frames: POPPY, at: 0.58 },
  { frames: POPPY, at: 0.6 },
  { frames: POPPY, at: 0.625 },
  { frames: DOGWOOD, at: 0.75 },
  { frames: FERN, at: 0.81 },
  { frames: POPPY, at: 0.94 },
  { frames: POPPY, at: 0.96 },
];

const PROPS: readonly Prop[] = [
  { art: LOG, at: LOG_AT },
  { art: HIVE, at: HIVE_AT },
];

/**
 * Bees round the hive: how many, how far out they circle (CSS px) and how fast (radians a second),
 * at rest and while the bear raids it; and how high over the ground they circle, in sprite pixels.
 */
const BEES = {
  calm: { count: 3, reach: 16, speed: 1.6 },
  raided: { count: 6, reach: 28, speed: 3.4 },
  height: 18,
} as const;

/** Wood chips: how often the beaver sends one flying, how they fly, and how long they lie. */
const CHIP = {
  every: 0.3,
  speed: 70,
  lift: 90,
  gravity: 320,
  rests: 1.2,
} as const;

type Doing = "gnawing" | "raiding";

interface Chip {
  x: number;
  y: number;
  vx: number;
  vy: number;
  /** Seconds since it landed, once it has. */
  landed: number | undefined;
}

/** Where the beaver stands to gnaw the log's end: just off it, facing it. */
function gnawingSpot(ground: Ground): number {
  return (
    ground.width * LOG_AT +
    ((LOG.width + BEAVER_WALK_1.width) / 2 - 5) * ground.scale
  );
}

const BEAVER: Member<Doing> = {
  walk: [BEAVER_WALK_1, BEAVER_WALK_2],
  stepSeconds: 0.2,
  speed: 26,
  routine: (_actor, ground) => {
    const spot = gnawingSpot(ground);
    return [
      { kind: "walk", to: spot },
      {
        kind: "pose",
        frames: [BEAVER_NIBBLE_1, BEAVER_NIBBLE_2],
        frameSeconds: 0.22,
        seconds: between(5, 8),
        isFacingLeft: true,
        doing: "gnawing",
      },
      rest(1.5, BEAVER_WALK_1),
      { kind: "walk", to: spot + between(60, ground.width * 0.22) },
      rest(between(1.5, 3), BEAVER_WALK_1),
    ];
  },
};

/** Where the bear stands to eat from the hive: its muzzle in it. */
function raidingSpot(ground: Ground): number {
  return (
    ground.width * HIVE_AT -
    ((BEAR_WALK_1.width + HIVE.width) / 2 - 7) * ground.scale
  );
}

const BEAR: Member<Doing> = {
  walk: [BEAR_WALK_1, BEAR_WALK_2],
  stepSeconds: 0.34,
  speed: 16,
  routine: (_actor, ground) => {
    if (Math.random() < 0.35) {
      return [
        { kind: "walk", to: raidingSpot(ground) },
        {
          kind: "pose",
          frames: [BEAR_EAT, BEAR_SNIFF],
          frameSeconds: 0.45,
          seconds: between(4, 7),
          isFacingLeft: false,
          doing: "raiding",
        },
        rest(between(1, 2), BEAR_WALK_1),
      ];
    }
    const pause = Math.random();
    return [
      { kind: "walk", to: between(0.3, 1) * ground.width },
      pause < 0.4
        ? {
            kind: "pose",
            frames: [BEAR_SNIFF, BEAR_WALK_1],
            frameSeconds: 0.6,
            seconds: between(2, 3.5),
          }
        : pause < 0.7
          ? rest(between(4, 7), BEAR_SIT)
          : rest(between(1, 2), BEAR_WALK_1),
    ];
  },
};

const GOOSE: Member<Doing> = {
  walk: [GOOSE_WALK_1, GOOSE_WALK_2],
  stepSeconds: 0.16,
  speed: 30,
  routine: (actor) => [
    { kind: "walk", to: actor.x + between(-140, 140) },
    {
      kind: "pose",
      frames: [GOOSE_PECK, GOOSE_WALK_1],
      frameSeconds: 0.3,
      seconds: between(1.5, 3),
    },
    ...(Math.random() < 0.35
      ? [
          {
            kind: "pose" as const,
            frames: [GOOSE_HONK, GOOSE_WALK_1] as const,
            frameSeconds: 0.25,
            seconds: 1,
          },
        ]
      : []),
    rest(between(0.8, 2), GOOSE_WALK_1),
  ],
};

/** The cast where they start: the beaver at its log, the geese in the middle, the bear further on. */
function castOn(ground: Ground): Actor<Doing>[] {
  return [
    castMember(BEAR, ground.width * 0.72, {
      steps: [rest(between(1, 3), BEAR_WALK_1)],
    }),
    castMember(GOOSE, ground.width * 0.46, {
      steps: [rest(between(0.5, 2), GOOSE_WALK_1)],
    }),
    castMember(GOOSE, ground.width * 0.53, {
      steps: [rest(between(0.5, 2), GOOSE_PECK)],
    }),
    castMember(BEAVER, gnawingSpot(ground), {
      isFacingLeft: true,
      steps: BEAVER.routine(castMember(BEAVER, 0), ground).slice(1),
    }),
  ];
}

function moveChips(chips: Chip[], elapsed: number, ground: Ground) {
  for (const chip of chips) {
    if (chip.landed !== undefined) {
      chip.landed += elapsed;
      continue;
    }
    chip.vy += CHIP.gravity * elapsed;
    chip.x += chip.vx * elapsed;
    chip.y += chip.vy * elapsed;
    if (chip.y >= ground.y - ground.scale) {
      chip.y = ground.y - ground.scale;
      chip.landed = 0;
    }
  }
  const settled = chips.filter(
    ({ landed }) => landed !== undefined && landed > CHIP.rests,
  );
  for (const chip of settled) chips.splice(chips.indexOf(chip), 1);
}

/** The hive's bees, circling it: more of them, wider and faster, while it's being raided. */
function drawBees(
  context: CanvasRenderingContext2D,
  { ground, palette }: Stage,
  seconds: number,
  isRaided: boolean,
) {
  const { count, reach, speed } = isRaided ? BEES.raided : BEES.calm;
  const centreX = ground.width * HIVE_AT;
  const centreY = ground.y - BEES.height * ground.scale;
  for (let bee = 0; bee < count; bee++) {
    const angle = seconds * speed * (1 + bee * 0.13) + bee * 2.1;
    const x = centreX + Math.cos(angle) * reach;
    const y = centreY + Math.sin(angle * 1.7) * reach * 0.45;
    context.fillStyle = palette[2];
    fillPixel(context, ground, x, y);
    context.fillStyle = palette[0];
    fillPixel(context, ground, x, y - ground.scale);
  }
}

function makeCanadaGround(): Scene {
  const chips: Chip[] = [];
  let sinceChip = 0;
  return groundScene<Doing>({
    flowers: FLOWERS,
    props: PROPS,
    castOn,
    advance(elapsed, actors, ground) {
      for (const actor of actors) {
        if (doingOf(actor) !== "gnawing") continue;
        sinceChip += elapsed;
        if (sinceChip < CHIP.every) continue;
        sinceChip = 0;
        const nose =
          actor.x + (actor.isFacingLeft ? -1 : 1) * 11 * ground.scale;
        chips.push({
          x: nose,
          y: ground.y - 4 * ground.scale,
          vx: between(-CHIP.speed, CHIP.speed),
          vy: -between(CHIP.lift * 0.5, CHIP.lift),
          landed: undefined,
        });
      }
      moveChips(chips, elapsed, ground);
    },
    draw(context, stage, actors, seconds) {
      const isRaided = actors.some((actor) => doingOf(actor) === "raiding");
      drawBees(context, stage, seconds, isRaided);
      context.fillStyle = stage.palette[1];
      for (const chip of chips) {
        context.globalAlpha =
          chip.landed === undefined ? 1 : 1 - chip.landed / CHIP.rests;
        fillPixel(context, stage.ground, chip.x, chip.y);
      }
      context.globalAlpha = 1;
    },
  });
}

interface CanadaGroundProps {
  isShown: boolean;
}

/** Canada's ground: a beaver gnawing its log, a bear raiding a beehive now and then, two geese, and poppies, dogwood and ferns. */
export function CanadaGround({ isShown }: CanadaGroundProps) {
  return (
    <PlaceScene
      isShown={isShown}
      colour="var(--theme-place-canada-default)"
      makeScene={makeCanadaGround}
    />
  );
}
