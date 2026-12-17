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
  type Step,
} from "./groundCast";
import { pixelArt } from "./pixelSprites";
import { PlaceScene, type Scene } from "./PlaceScene";

const LION_WALK_1 = pixelArt([
  ".##..................#.#.#........",
  "####.................#o#o#........",
  "####.................#####........",
  ".##..................#####........",
  ".#................###x#######.....",
  ".#................####xx#####.....",
  ".##..............#######x####.....",
  "..#......########o#######ooo#.....",
  "...##.###oooooooo#x#####oo#oo#....",
  "....##oooxxxxxxxx##xx###oooooo#...",
  ".....#xxxxxxxxxxxx###xx##ooooo#...",
  ".....#xxxxxxxxxxxx#####x##oo###...",
  ".....#xxxxxxxxxxxx#######x###.....",
  "......#####xxxxxxx###########.....",
  "........#x################........",
  "........#x####......#x####........",
  "........#x####......#xx###........",
  "........#x####......#x####........",
  "........#x####......#x####........",
  "........#x####......#x####........",
  "........#######.....#######.......",
]);

const LION_WALK_2 = pixelArt([
  ".##..................#.#.#........",
  "####.................#o#o#........",
  "####.................#####........",
  ".##..................#####........",
  ".#................###x#######.....",
  ".#................####xx#####.....",
  ".##..............#######x####.....",
  "..#......########o#######ooo#.....",
  "...##.###oooooooo#x#####oo#oo#....",
  "....##oooxxxxxxxx##xx###oooooo#...",
  ".....#xxxxxxxxxxxx###xx##ooooo#...",
  ".....#xxxxxxxxxxxx#####x##oo###...",
  ".....#xxxxxxxxxxxx#######x###.....",
  "......###xx###xxxx###########.....",
  ".........###x#############........",
  ".........###x#.......x####........",
  ".........###x#.......#x#x#........",
  ".........###x#.......###x#........",
  ".........###x#.......###x#........",
  ".........###x#.......###x#........",
  ".........######......######.......",
]);

const LION_ROAR = pixelArt([
  ".##..................#.#.#........",
  "####.................#o#o#........",
  "####.................#####........",
  ".##..................#####........",
  ".#................###x#######.....",
  ".#................####xx#####.....",
  ".##..............#######x####.....",
  "..#......########o#######ooo#.....",
  "...##.###oooooooo#x#####oo#oo#....",
  "....##oooxxxxxxxx##xx###oooooo#...",
  ".....#xxxxxxxxxxxx###xx##ooooo#...",
  ".....#xxxxxxxxxxxx#####x##oo###...",
  ".....#xxxxxxxxxxxx#######x###xx...",
  "......#####xxxxxxx#############...",
  "........#x################........",
  "........#x####......#x####........",
  "........#x####......#xx###........",
  "........#x####......#x####........",
  "........#x####......#x####........",
  "........#x####......#x####........",
  "........#######.....#######.......",
]);

const LION_SIT = pixelArt([
  ".................#.#.#............",
  ".................#o#o#............",
  ".................#####............",
  ".................x####............",
  "................##xx###...........",
  "..............######x####.........",
  "..............###########.........",
  "..............x#######o##.........",
  "..##.........##xx####o#oo#........",
  ".####........####xx#oooooo#.......",
  ".####......#########oooooo#.......",
  "..##.....##ooo#######ooooo#.......",
  "...##...#ooxxx#############.......",
  ".....#.#oxxxxx#x#########.........",
  ".....#.#xxxxxxxxxx#####...........",
  "......##xxxxxxxx##x###............",
  "......##xxxxxxxx####x#............",
  ".......#xxxxxxxx####x#............",
  ".......#xxxxxxxx####x#............",
  ".......########x####x#............",
  ".......#xxxxxx######x#............",
  ".......########.#######...........",
]);

const LION_SIT_ROAR = pixelArt([
  ".................#.#.#............",
  ".................#o#o#............",
  ".................#####............",
  ".................x####............",
  "................##xx###...........",
  "..............######x####.........",
  "..............###########.........",
  "..............x#######o##.........",
  "..##.........##xx####o#oo#........",
  ".####........####xx#oooooo#.......",
  ".####......#########oooooo#.......",
  "..##.....##ooo#######ooo###.......",
  "...##...#ooxxx###########xx.......",
  ".....#.#oxxxxx#x###########.......",
  ".....#.#xxxxxxxxxx#####...........",
  "......##xxxxxxxx##x###............",
  "......##xxxxxxxx####x#............",
  ".......#xxxxxxxx####x#............",
  ".......#xxxxxxxx####x#............",
  ".......########x####x#............",
  ".......#xxxxxx######x#............",
  ".......########.#######...........",
]);

const LION_STRETCH = pixelArt([
  ".##...............................",
  "####..............................",
  "####..............................",
  ".##...............................",
  "..#.#................#.#.#........",
  "..#.###..............#o#o#........",
  "...##oo##............#####........",
  "....#xxoo###........######........",
  "....#xxxxooo##......######........",
  "....#xxxxxxxoo##..x#########......",
  "....#xxxxxxxxxoo###xx#######......",
  "....####xxxxxxxxoo###xx##oo##.....",
  ".....#x#xxxxxxxxx#######oo###.....",
  ".....#x##xxxxxxx########ooooo##...",
  ".....#x#####xxxxxx######oooooo#...",
  ".....#x####.##xxxxxx####oooooo#...",
  ".....#x####...##xx##xx#########...",
  ".....#x####.....######xx####......",
  ".....#x####.......######x#######..",
  ".....#x####........#######xxxxx###",
  ".....#x####........#x#xx#xxxxxx###",
  ".....######........###############",
]);

const MOOSE_WALK_1 = pixelArt([
  ".............................#..#..#.....#.#",
  ".............................#o#o#o#....#o#o",
  "............................#ooooooo#..#ooo#",
  "............................#oooooooo##oooo#",
  ".............................##oooooo#oooo#.",
  "...............................###oo##ooo#..",
  "..................................#x####....",
  "......................########...#xxxxx#....",
  ".....................#oooooooo###xxxxxxx#...",
  "....................#oxxxxxxxxo##x#xxxxxx#..",
  "..............######oxxxxxxxxxx##xxxxxxxxx#.",
  "...........###ooooooxxxxxxxxxxxo##xxxxxxxxx#",
  ".........##oooxxxxxxxxxxxxxxxxxx#.##xxxxxx##",
  "........#ooxxxxxxxxxxxxxxxxxxxxx#...#xxx###.",
  ".......#oxxxxxxxxxxxxxxxxxxxxxxx#...#x##....",
  ".......#xxxxxxxxxxxxxxxxxxxxxxx#....#x#.....",
  ".......#xxxxxxxxxxxxxxxxxxxxxxx#.....#......",
  ".......#xxxxxxxxxxxxxxxxxxxxxx#.............",
  "........#xxxxxxxxxxxxxxxxxxxx####...........",
  ".........####xxxxxxxxxxxxxx######...........",
  "..........#x##xxxxxxxxxx####x####...........",
  "..........#x############...#x####...........",
  "..........#x####...........#x####...........",
  "..........#x####...........#x####...........",
  "..........#x####...........#x####...........",
  "..........#x####...........#x####...........",
  "..........#x####...........#x####...........",
  "..........#x####...........#x####...........",
  "..........#x####...........#x####...........",
  "..........#x####...........#x####...........",
  "..........######...........######...........",
]);

const MOOSE_WALK_2 = pixelArt([
  ".............................#..#..#.....#.#",
  ".............................#o#o#o#....#o#o",
  "............................#ooooooo#..#ooo#",
  "............................#oooooooo##oooo#",
  ".............................##oooooo#oooo#.",
  "...............................###oo##ooo#..",
  "..................................#x####....",
  "......................########...#xxxxx#....",
  ".....................#oooooooo###xxxxxxx#...",
  "....................#oxxxxxxxxo##x#xxxxxx#..",
  "..............######oxxxxxxxxxx##xxxxxxxxx#.",
  "...........###ooooooxxxxxxxxxxxo##xxxxxxxxx#",
  ".........##oooxxxxxxxxxxxxxxxxxx#.##xxxxxx##",
  "........#ooxxxxxxxxxxxxxxxxxxxxx#...#xxx###.",
  ".......#oxxxxxxxxxxxxxxxxxxxxxxx#...#x##....",
  ".......#xxxxxxxxxxxxxxxxxxxxxxx#....#x#.....",
  ".......#xxxxxxxxxxxxxxxxxxxxxxx#.....#......",
  ".......#xxxxxxxxxxxxxxxxxxxxxx#.............",
  "........#xxxxxxxxxxxxxxxxxxxx##.............",
  ".........##xx###xxxxxxxxxxx######...........",
  "...........###x#xxxxxxxx###.###x#...........",
  "...........###x#########....###x#...........",
  "...........###x#............###x#...........",
  "...........###x#............###x#...........",
  "...........###x#............###x#...........",
  "...........###x#............###x#...........",
  "...........###x#............###x#...........",
  "...........###x#............###x#...........",
  "...........###x#............###x#...........",
  "...........###x#............###x#...........",
  "...........#####............#####...........",
]);

const MOOSE_BROWSE_1 = pixelArt([
  ".............................#o#o#o#....#o#o",
  "............................#ooooooo#..#ooo#",
  "............................#oooooooo##oooo#",
  ".............................##oooooo#oooo#.",
  "...............................###oo##ooo#..",
  "..................................#x####....",
  "................................##xxxxx#....",
  "...............................##xxxxxxx#...",
  "...............................##x#xxxxxx#..",
  "..............................#x#xxxxxxxxx#.",
  "......................#########xx#xxxxxxxxx#",
  ".....................#oooooooo#xxx##xxxxxx##",
  "....................#oxxxxxxxxo#xx#.#xxx###.",
  "..............######oxxxxxxxxxx#xx#.........",
  "...........###ooooooxxxxxxxxxxxo##..........",
  ".........##oooxxxxxxxxxxxxxxxxxx##..........",
  "........#ooxxxxxxxxxxxxxxxxxxxxx#...........",
  ".......#oxxxxxxxxxxxxxxxxxxxxxxx#...........",
  ".......#xxxxxxxxxxxxxxxxxxxxxxx#............",
  ".......#xxxxxxxxxxxxxxxxxxxxxxx#............",
  ".......#xxxxxxxxxxxxxxxxxxxxxx#.............",
  "........#xxxxxxxxxxxxxxxxxxxx####...........",
  ".........####xxxxxxxxxxxxxx######...........",
  "..........#x##xxxxxxxxxx####x####...........",
  "..........#x############...#x####...........",
  "..........#x####...........#x####...........",
  "..........#x####...........#x####...........",
  "..........#x####...........#x####...........",
  "..........#x####...........#x####...........",
  "..........#x####...........#x####...........",
  "..........#x####...........#x####...........",
  "..........#x####...........#x####...........",
  "..........#x####...........#x####...........",
  "..........######...........######...........",
]);

const MOOSE_BROWSE_2 = pixelArt([
  ".............................#..#..#.....#.#",
  ".............................#o#o#o#....#o#o",
  "............................#ooooooo#..#ooo#",
  "............................#oooooooo##oooo#",
  ".............................##oooooo#oooo#.",
  "...............................###oo##ooo#..",
  "................................###x####....",
  "...............................#x#xxxxx#....",
  "...............................##xxxxxxx#...",
  "..............................#x#x#xxxxxx#..",
  "......................#########x#xxxxxxxxx#.",
  ".....................#oooooooo#xx#xxxxxxxxx#",
  "....................#oxxxxxxxxo#xx##xxxxxx##",
  "..............######oxxxxxxxxxx#xx#.#xxx###.",
  "...........###ooooooxxxxxxxxxxxo##..........",
  ".........##oooxxxxxxxxxxxxxxxxxx##..........",
  "........#ooxxxxxxxxxxxxxxxxxxxxx#...........",
  ".......#oxxxxxxxxxxxxxxxxxxxxxxx#...........",
  ".......#xxxxxxxxxxxxxxxxxxxxxxx#............",
  ".......#xxxxxxxxxxxxxxxxxxxxxxx#............",
  ".......#xxxxxxxxxxxxxxxxxxxxxx#.............",
  "........#xxxxxxxxxxxxxxxxxxxx####...........",
  ".........####xxxxxxxxxxxxxx######...........",
  "..........#x##xxxxxxxxxx####x####...........",
  "..........#x############...#x####...........",
  "..........#x####...........#x####...........",
  "..........#x####...........#x####...........",
  "..........#x####...........#x####...........",
  "..........#x####...........#x####...........",
  "..........#x####...........#x####...........",
  "..........#x####...........#x####...........",
  "..........#x####...........#x####...........",
  "..........#x####...........#x####...........",
  "..........######...........######...........",
]);

const REINDEER_WALK_1 = pixelArt([
  "..................x.#...x.#.....",
  "...................x.#.x.#......",
  ".................x.#x.#.#.......",
  "..................x.#x##x.#.....",
  "...................xx##x.#......",
  "...................x.#x.#.......",
  "...................x.#.#........",
  "....................xx##........",
  ".....................x####......",
  ".....................##x#xx#....",
  ".....................##xxxxx#...",
  "....................#xx#####....",
  "...........######...#xx#........",
  "........###oooooo####xx#........",
  ".....o##oooxxxxxxooo###.........",
  ".....#ooxxxxxxxxxxxxooo.........",
  ".....#xxxxxxxxxxxxxxxoo.........",
  ".....#xxxxxxxxxxxxxxxoo.........",
  "......###xxxxxxxxx###oo.........",
  ".......####oooooo###.##.........",
  ".......##.#######.##.##.........",
  ".......##.##......##.##.........",
  ".......##.##......##.##.........",
  ".......##.##......##.##.........",
  ".......##.##......##.##.........",
  ".......##.##......##.##.........",
  ".......##.##......##.##.........",
  ".......##.##......##.##.........",
  ".......##.##......##.##.........",
]);

const REINDEER_WALK_2 = pixelArt([
  "..................x.#...x.#.....",
  "...................x.#.x.#......",
  ".................x.#x.#.#.......",
  "..................x.#x##x.#.....",
  "...................xx##x.#......",
  "...................x.#x.#.......",
  "...................x.#.#........",
  "....................xx##........",
  ".....................x####......",
  ".....................##x#xx#....",
  ".....................##xxxxx#...",
  "....................#xx#####....",
  "...........######...#xx#........",
  "........###oooooo####xx#........",
  ".....o##oooxxxxxxooo###.........",
  ".....#ooxxxxxxxxxxxxooo.........",
  ".....#xxxxxxxxxxxxxxxoo.........",
  ".....#xxxxxxxxxxxxxxxoo.........",
  "......##x##xxxxxxxxx#oo#........",
  "......#####oooooo####.##........",
  "......##.########..##.##........",
  "......##.##........##.##........",
  "......##.##........##.##........",
  "......##.##........##.##........",
  "......##.##........##.##........",
  "......##.##........##.##........",
  "......##.##........##.##........",
  "......##.##........##.##........",
  "......##.##........##.##........",
]);

const REINDEER_GRAZE = pixelArt([
  "...........######...............",
  "........###oooooo###............",
  ".....o##oooxxxxxxooo###.........",
  ".....#ooxxxxxxxxxxxxooo.........",
  ".....#xxxxxxxxxxxxxxxoo#........",
  ".....#xxxxxxxxxxxxxxxoo#........",
  "......###xxxxxxxxx###oo#........",
  ".......####oooooo###.#xx#.......",
  ".......##.#######.##.#xx#....x.#",
  ".......##.##......##.##xx#..x.#x",
  ".......##.##......##.##xxxx###x.",
  ".......##.##......##.##xx##xx###",
  ".......##.##......##.##xx###x.#.",
  ".......##.##......##.##.#x#x#x.#",
  ".......##.##......##.##.#xxxx#x.",
  ".......##.##......##.##..####.#x",
  ".......##.##......##.##.........",
]);

const BIRCH = pixelArt([
  "..........#####...........",
  "........##ooooo#..........",
  ".......#ooxxxxxo#.........",
  "......#oxxooxxxxo###.#....",
  ".....#oxx####xxxxooo##....",
  "....#oxxxxxxxxxxxxxxoo#...",
  "...#oxxxxxxxxooxxxxxxx#...",
  "..#oxxxxxxxx####xxxxxxo#..",
  "...#xxooxxxxxxxxxxxxxx#...",
  "...#x####xxxxxxxxxxxx#....",
  "....##xxxxxxxxxxxxxxxx##..",
  "......#xxxxxxxxxxxxxxxx#..",
  ".....#xxxxxxxxxxxxxxxxxo#.",
  "...##xxxxxxxxxxxxxxxxxxx#.",
  "..#xx####xxxxxxxxxxxxxxxo#",
  ".#oxxxxxxxxxxxxxxxxx#####.",
  ".#xxxxxxxxxxxxxx#xxxxxx##.",
  ".#xxxxxxxx##xx#####xxx#.#.",
  ".#xxxxxxx#.###.#...###..#.",
  "..#xxxxxx#.####......#....",
  "..###x####.#o#.......#....",
  "..#..#....##o#............",
  ".....#.....#o#............",
  "...........#o#............",
  "...........#o#............",
  "...........#o#............",
  "...........#o#............",
  "...........###............",
  "...........#o#............",
  "...........#o#............",
  "...........#o#............",
  "...........#o#............",
  "...........#o#............",
  "...........#o#............",
  "...........#o#............",
  "...........###............",
  "...........#o#............",
  "...........#o#............",
  "...........#o#............",
  "...........#o#............",
  "...........#o#............",
  "...........###............",
]);

const RAUK = pixelArt([
  "......##########........",
  "....##oooooooooo###.....",
  "...#ooooooooo#oooxx#....",
  "...#ooooo#oooooooox#....",
  "...#oooooooooooooxx#....",
  "....#oooooooooooxx#.....",
  ".....#ooooxooooox#......",
  "......#xooxoooxx#.......",
  "......#xooxoooxx#.......",
  ".......#xooxooox#.......",
  ".......#oooxoooxx#......",
  ".......#oooxoooxx#......",
  "......#ooooooxoox#......",
  "......#ooooooxooxx#.....",
  "......#o#ooooxooxx#.....",
  ".....#ooooooooxoox#.....",
  ".....#ooooooooxoxx#.....",
  ".....#ooxoooooxooxx#....",
  "....#oooxooooooxoox#....",
  "....#oooxooo#ooooxx#....",
  "....#ooooxoooooooxx#....",
  "....#oo#oxooooooooox#...",
  "...#ooooooooooooooxx#...",
  "...###################..",
]);

const TWINFLOWER_1 = pixelArt([
  ".....#.....",
  "....###....",
  "...#.#.#...",
  "..#..#..#..",
  ".#x#.#.#x#.",
  "#ooo###ooo#",
  "#o#o###o#o#",
  ".....#.....",
  ".....#.....",
  ".xx..#.....",
  "xxxx.#.xx..",
  ".....#xxxx.",
]);

const TWINFLOWER_2 = pixelArt([
  "......#....",
  ".....###...",
  "....#.#.#..",
  "...#..#..#.",
  "..#x#.#.#x#",
  ".#ooo###ooo",
  ".#o#o###o#o",
  ".....#.....",
  ".....#.....",
  ".xx..#.....",
  "xxxx.#.xx..",
  ".....#xxxx.",
]);

const SMULTRON_1 = pixelArt([
  "...o.........o....",
  "..oxo.......oxo...",
  "...o..x.x....o....",
  ".x.x.xxxxx.x.x.x..",
  "xxxxx.xxx.xxxxxxx.",
  ".xxx.##.x..xxx##..",
  "..x..#o..x..x.#o..",
  "..x...#..x..x..#..",
]);

const SMULTRON_2 = pixelArt([
  "....o.........o...",
  "...oxo.......oxo..",
  "....o..x.x....o...",
  ".x.x.xxxxx.x.x.x..",
  "xxxxx.xxx.xxxxxxx.",
  ".xxx.##.x..xxx##..",
  "..x..#o..x..x.#o..",
  "..x...#..x..x..#..",
]);

const ROSE_1 = pixelArt([
  "..........###...",
  ".......###oo##..",
  "...####xx#o#o#..",
  "..#oo##xx#ooo#..",
  ".##o#o#xxx###x#.",
  ".##ooo###xxxxx#.",
  ".#x###oo##x####.",
  ".#xxx#o#o##oo##.",
  ".#xxx#ooo##o#o#.",
  ".##xx######ooo#.",
  "...##..##..###..",
  ".......#.#......",
  ".....#.#........",
]);

const ROSE_2 = pixelArt([
  "...........###..",
  "........###oo##.",
  "....####xx#o#o#.",
  "...#oo##xx#ooo#.",
  "..##o#o#xxx###x#",
  "..##ooo###xxxxx#",
  "..#x###oo##x####",
  "..#xxx#o#o##oo##",
  "..#xxx#ooo##o#o#",
  "..##xx######ooo#",
  "....##.###..###.",
  ".......#.#......",
  ".....#.#........",
]);

const BRUDSPORRE_1 = pixelArt([
  "....#....",
  "...#x#...",
  "...#o#...",
  "...#o#...",
  "..#oxo#..",
  "..#oox#..",
  "..#xoo#..",
  "..#oxo#..",
  "..#oox#..",
  "..#####..",
  "....#....",
  "....#....",
  "....#....",
  "#...#...#",
  ".#..#..#.",
  ".x#.#.#x.",
  "..x###x..",
  "...x#x...",
]);

const BRUDSPORRE_2 = pixelArt([
  ".....#...",
  "....#o#..",
  "....#x#..",
  "....#o#..",
  "...#xoo#.",
  "...#oxo#.",
  "..#xoo#..",
  "..#oxo#..",
  "..#oox#..",
  "..#####..",
  "....#....",
  "....#....",
  "....#....",
  "#...#...#",
  ".#..#..#.",
  ".x#.#.#x.",
  "..x###x..",
  "...x#x...",
]);

const BLAELD_1 = pixelArt([
  ".....#.....",
  ".....xxo...",
  ".....#.....",
  "...ox#o....",
  ".....#.....",
  "....o#..xo.",
  ".....#xx...",
  ".ox..#oxo..",
  "...xx#.....",
  "..oxo#..xo.",
  ".....#xx...",
  ".ox..#oxo..",
  "...xx#.....",
  "..oxo#..xo.",
  ".....#xx...",
  ".....#oxo..",
  ".....#.....",
  "x....#....x",
  ".xx..#..xx.",
  "..xx.#.xx..",
  "...xx#xx...",
  ".....#.....",
]);

const BLAELD_2 = pixelArt([
  "......#....",
  "......xxo..",
  "......#....",
  "....ox#o...",
  "......#....",
  ".....o#..xo",
  "......#xx..",
  "..ox..#oxo.",
  "....xx#....",
  "...oxo#.xo.",
  ".....#xx...",
  ".ox..#oxo..",
  "...xx#.....",
  "..oxo#..xo.",
  ".....#xx...",
  ".....#oxo..",
  ".....#.....",
  "x....#....x",
  ".xx..#..xx.",
  "..xx.#.xx..",
  "...xx#xx...",
  ".....#.....",
]);

/** The rauk (sea stack) the lion climbs and the birch the moose browses, as shares of the way across. */
const RAUK_AT = 0.3;
const BIRCH_AT = 0.9;

const TWINFLOWER: Flower["frames"] = [TWINFLOWER_1, TWINFLOWER_2];
const SMULTRON: Flower["frames"] = [SMULTRON_1, SMULTRON_2];
const ROSE: Flower["frames"] = [ROSE_1, ROSE_2];
const BRUDSPORRE: Flower["frames"] = [BRUDSPORRE_1, BRUDSPORRE_2];
const BLAELD: Flower["frames"] = [BLAELD_1, BLAELD_2];

const FLOWERS: readonly Flower[] = [
  { frames: TWINFLOWER, at: 0.035 },
  { frames: SMULTRON, at: 0.08 },
  { frames: ROSE, at: 0.16 },
  { frames: BRUDSPORRE, at: 0.22 },
  { frames: BLAELD, at: 0.262 },
  { frames: BLAELD, at: 0.34 },
  { frames: SMULTRON, at: 0.46 },
  { frames: TWINFLOWER, at: 0.54 },
  { frames: TWINFLOWER, at: 0.555 },
  { frames: ROSE, at: 0.63 },
  { frames: BRUDSPORRE, at: 0.79 },
  { frames: SMULTRON, at: 0.83 },
  { frames: TWINFLOWER, at: 0.965 },
];

const PROPS: readonly Prop[] = [
  { art: RAUK, at: RAUK_AT },
  { art: BIRCH, at: BIRCH_AT },
];

/** Birch leaves the moose shakes loose: how often, how they fall (CSS px a second) and sway, and how long they lie. */
const LEAF = {
  every: 0.7,
  fall: 22,
  sway: 10,
  rests: 1.8,
} as const;

type Doing = "browsing";

interface Leaf {
  x: number;
  y: number;
  /** Seconds since it came loose, and since it landed, once it has. */
  age: number;
  landed: number | undefined;
}

/** Where the lion stands beside the rauk, on the side it's coming from. */
function besideRauk(ground: Ground, side: -1 | 1): number {
  return ground.width * RAUK_AT + side * (RAUK.width / 2 + 10) * ground.scale;
}

/** Up on the rauk: its top's middle, under the sitting lion's feet. */
function onRauk(ground: Ground): number {
  return ground.width * RAUK_AT + ground.scale;
}

const LION: Member<Doing> = {
  walk: [LION_WALK_1, LION_WALK_2],
  stepSeconds: 0.22,
  speed: 24,
  routine: (actor, ground) => {
    if (Math.random() < 0.4) {
      const side = actor.x < ground.width * RAUK_AT ? -1 : 1;
      const isFacingLeft = Math.random() < 0.5;
      const roars: Step<Doing>[] =
        Math.random() < 0.6
          ? [
              {
                kind: "pose",
                frames: [LION_SIT_ROAR],
                frameSeconds: 1.2,
                seconds: 1.2,
                isFacingLeft,
              },
              rest(between(2, 4), LION_SIT),
            ]
          : [];
      return [
        { kind: "walk", to: besideRauk(ground, side) },
        {
          kind: "hop",
          to: onRauk(ground),
          lift: RAUK.height - 1,
          seconds: 0.5,
          frame: LION_WALK_2,
        },
        {
          kind: "pose",
          frames: [LION_SIT],
          frameSeconds: 1,
          seconds: between(2, 4),
          isFacingLeft,
        },
        ...roars,
        {
          kind: "hop",
          to: besideRauk(ground, Math.random() < 0.5 ? -1 : 1),
          lift: 0,
          seconds: 0.5,
          frame: LION_WALK_2,
        },
      ];
    }
    const pause = Math.random();
    return [
      { kind: "walk", to: between(0.05, 0.7) * ground.width },
      pause < 0.35
        ? rest(between(2.5, 4), LION_STRETCH)
        : pause < 0.55
          ? {
              kind: "pose",
              frames: [LION_ROAR, LION_WALK_1],
              frameSeconds: 0.5,
              seconds: 1.5,
            }
          : rest(between(1.5, 3), LION_WALK_1),
    ];
  },
};

/** Where the moose stands to browse the birch: its muzzle up in the lowest leaves. */
function browsingSpot(ground: Ground): number {
  return ground.width * BIRCH_AT - 26 * ground.scale;
}

const MOOSE: Member<Doing> = {
  walk: [MOOSE_WALK_1, MOOSE_WALK_2],
  stepSeconds: 0.38,
  speed: 18,
  routine: (_actor, ground) =>
    Math.random() < 0.45
      ? [
          { kind: "walk", to: browsingSpot(ground) },
          {
            kind: "pose",
            frames: [MOOSE_BROWSE_1, MOOSE_BROWSE_2],
            frameSeconds: 0.35,
            seconds: between(5, 8),
            isFacingLeft: false,
            doing: "browsing",
          },
          rest(between(1, 2), MOOSE_WALK_1),
        ]
      : [
          { kind: "walk", to: between(0.45, 0.85) * ground.width },
          rest(between(2, 5), MOOSE_WALK_1),
        ],
};

const REINDEER: Member<Doing> = {
  walk: [REINDEER_WALK_1, REINDEER_WALK_2],
  stepSeconds: 0.18,
  speed: 28,
  routine: (actor) => [
    { kind: "walk", to: actor.x + between(-160, 160) },
    {
      kind: "pose",
      frames: [REINDEER_GRAZE],
      frameSeconds: 1,
      seconds: between(2, 5),
    },
    rest(between(1, 2.5), REINDEER_WALK_1),
  ],
};

/** The cast where they start: two reindeer to the left, the lion in the middle, the moose by its birch. */
function castOn(ground: Ground): Actor<Doing>[] {
  return [
    castMember(MOOSE, ground.width * 0.72, {
      steps: [rest(between(1, 3), MOOSE_WALK_1)],
    }),
    castMember(REINDEER, ground.width * 0.12, {
      steps: [rest(between(0.5, 2), REINDEER_GRAZE)],
    }),
    castMember(REINDEER, ground.width * 0.19, {
      isFacingLeft: true,
      steps: [rest(between(0.5, 2), REINDEER_WALK_1)],
    }),
    castMember(LION, ground.width * 0.5, {
      steps: [rest(between(1, 2), LION_WALK_1)],
    }),
  ];
}

function moveLeaves(leaves: Leaf[], elapsed: number, ground: Ground) {
  for (const leaf of leaves) {
    leaf.age += elapsed;
    if (leaf.landed !== undefined) {
      leaf.landed += elapsed;
      continue;
    }
    leaf.y += LEAF.fall * elapsed;
    leaf.x += Math.cos(leaf.age * 2.4) * LEAF.sway * elapsed;
    if (leaf.y >= ground.y - ground.scale) {
      leaf.y = ground.y - ground.scale;
      leaf.landed = 0;
    }
  }
  const settled = leaves.filter(
    ({ landed }) => landed !== undefined && landed > LEAF.rests,
  );
  for (const leaf of settled) leaves.splice(leaves.indexOf(leaf), 1);
}

function makeSwedenGround(): Scene {
  const leaves: Leaf[] = [];
  let sinceLeaf = 0;
  return groundScene<Doing>({
    flowers: FLOWERS,
    props: PROPS,
    castOn,
    advance(elapsed, actors, ground) {
      if (actors.some((actor) => doingOf(actor) === "browsing")) {
        sinceLeaf += elapsed;
        if (sinceLeaf >= LEAF.every) {
          sinceLeaf = 0;
          leaves.push({
            x: ground.width * BIRCH_AT + between(-8, 4) * ground.scale,
            y: ground.y - between(20, 26) * ground.scale,
            age: Math.random() * 3,
            landed: undefined,
          });
        }
      }
      moveLeaves(leaves, elapsed, ground);
    },
    draw(context, { ground, palette }) {
      context.fillStyle = palette[1];
      for (const leaf of leaves) {
        context.globalAlpha =
          leaf.landed === undefined ? 1 : 1 - leaf.landed / LEAF.rests;
        fillPixel(context, ground, leaf.x, leaf.y);
      }
      context.globalAlpha = 1;
    },
  });
}

interface SwedenGroundProps {
  isShown: boolean;
}

/** Sweden's ground: the crowned lion climbing a rauk, a moose browsing a birch, two reindeer, and twinflower, wild strawberries, Visby roses, fragrant orchids and viper's bugloss. */
export function SwedenGround({ isShown }: SwedenGroundProps) {
  return (
    <PlaceScene
      isShown={isShown}
      colour="var(--theme-place-sweden-default)"
      makeScene={makeSwedenGround}
    />
  );
}
