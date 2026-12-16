import { brailleDots, type BrailleDots } from "./BrailleArt";
import {
  addDot,
  DOT_RADIUS,
  PlaceScene,
  type Scene,
  type SceneSize,
} from "./PlaceScene";

/** Boston Common: an elm and the bandstand. */
const COMMON = brailleDots(
  [
    "⠀⠀⣀⢤⢤⡠⣄⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
    "⢠⢮⡳⣕⢕⢝⢮⡻⣦⡀⠀⠀⠀⢠⠀⠀⠀⠀",
    "⣗⢕⢝⢮⡳⣕⢕⢝⢮⡃⣀⢤⢖⢞⢖⢦⢄⡀",
    "⠈⠳⣕⢕⢝⢮⡳⣕⠕⣱⣕⣕⣕⣕⣕⣕⣕⣵",
    "⠀⠀⠈⠳⣵⠓⠋⠀⠀⢸⠀⢸⠀⢸⠀⢸⠀⢸",
    "⠀⠀⠀⠀⣿⠀⠀⠀⠀⢸⠉⢱⠉⢱⠉⢱⠉⢹",
    "⠀⠀⠀⠀⣿⠀⠀⠀⠀⣗⣝⣕⣝⣕⣝⣕⣝⣽",
  ].join("\n"),
  { shouldFillHoles: false },
);

/** The Massachusetts State House, domed. */
const STATE_HOUSE = brailleDots(
  [
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⡄⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢰⢵⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⢀⢔⢞⢕⢕⢝⢖⢄⠀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⣞⢕⢕⢕⢕⢕⢕⢝⡆⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠘⠓⢓⣓⢕⣕⢕⣓⠓⠛⠀⠀⠀⠀⠀⠀",
    "⣀⣀⣀⡀⢀⢤⢖⢞⢕⢕⢕⢖⢕⢕⢝⢖⢦⢄⠀⣀⣀⣀",
    "⣗⠵⣕⡇⢸⡕⠓⡕⠓⡕⠓⡕⠓⡕⠓⡕⠓⣽⠀⣗⠵⣽",
    "⣟⢤⢗⡇⢸⡇⠀⡇⠀⡇⠀⡇⠀⡇⠀⡇⠀⣿⠀⣟⢤⢿",
    "⣷⠉⣗⡇⣗⡽⠻⣝⠝⢝⡽⠻⣝⠝⢝⡽⠻⣕⡇⣷⠉⣿",
    "⣗⣝⣕⡇⣗⡇⠀⣿⠀⢸⡇⠀⣿⠀⢸⡇⠀⣗⡇⣗⣝⣽",
  ].join("\n"),
  { shouldFillHoles: false },
);

/** Park Street Church's steeple. */
const PARK_STREET_CHURCH = brailleDots(
  [
    "⠀⠀⠀⠀⢀⢄⠀⠀⠀⠀",
    "⠀⠀⠀⠀⢸⢽⠀⠀⠀⠀",
    "⠀⠀⠀⠀⣗⢕⡇⠀⠀⠀",
    "⠀⠀⠀⠀⣗⢕⡇⠀⠀⠀",
    "⠀⠀⠀⢸⡵⡵⣽⠀⠀⠀",
    "⠀⠀⠀⣸⢕⢖⢽⡀⠀⠀",
    "⠀⠀⠀⣗⡕⠕⣕⡇⠀⠀",
    "⠀⠀⢀⢗⢕⢖⢕⢇⠀⠀",
    "⠀⠀⢸⢵⠓⡓⢳⢽⠀⠀",
    "⠀⠀⢸⢝⢤⢥⢜⢽⠀⠀",
    "⢠⢤⢞⢕⢕⢕⢕⢝⢦⢤",
    "⢸⡏⢱⢕⢕⢕⢕⢵⠉⣿",
    "⢸⢕⢞⢕⡵⡵⣕⢝⢖⢽",
    "⢸⣕⣕⣕⡇⠀⣗⣕⣕⣽",
  ].join("\n"),
  { shouldFillHoles: false },
);

/** The Granary Burying Ground: headstones and the Franklin obelisk. */
const GRANARY = brailleDots(
  [
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⡄⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢸⢽⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢸⢽⠀⠀⠀",
    "⠀⠀⠀⠀⣠⢄⠀⠀⠀⢀⡀⠀⢸⢽⠀⠀⠀",
    "⢰⢝⡆⢀⢗⡽⣔⢦⠀⣗⢽⠀⢸⢽⠀⢠⢶",
    "⣸⣕⣇⣸⣕⣇⣸⣕⣇⣗⣽⣀⣗⣕⣇⣗⣽",
  ].join("\n"),
  { shouldFillHoles: false },
);

/** King's Chapel: a squat stone tower over a columned porch. */
const KINGS_CHAPEL = brailleDots(
  [
    "⠀⠀⠀⢸⢝⢝⢝⢝⢝⢽⠀⠀⠀",
    "⠀⠀⠀⢸⢕⢵⠑⢱⢕⢽⠀⠀⠀",
    "⠀⠀⠀⢸⢕⢽⣀⣸⢕⢽⠀⠀⠀",
    "⠀⠀⠀⢨⢗⢕⢕⢕⢕⢯⠀⠀⠀",
    "⠀⠀⠀⠰⣕⢕⢕⢕⢕⡵⠀⠀⠀",
    "⢻⠛⢻⠛⢳⠓⢳⠓⢳⠛⢻⠛⡝",
    "⢸⠀⢸⠀⢸⠀⢸⠀⢸⠀⢸⠀⡇",
    "⣸⣀⣸⣀⣸⣀⣸⣀⣸⣀⣸⣀⣇",
  ].join("\n"),
  { shouldFillHoles: false },
);

/** Franklin's statue on its plinth, at the first public school's site. */
const FRANKLIN = brailleDots(
  [
    "⠀⠀⢀⢤⢄⠀⠀",
    "⠀⠀⣤⢕⢥⡄⠀",
    "⠀⠀⣗⢕⢕⠧⡄",
    "⠀⠀⣕⢕⢝⡄⡇",
    "⠀⠀⠉⡏⡏⠁⡇",
    "⠀⠰⣖⢕⢕⡶⠁",
    "⠀⠀⣷⠉⢱⡇⠀",
    "⠀⠀⣟⢤⢜⡇⠀",
    "⠀⣖⣕⣕⣕⣕⡆",
  ].join("\n"),
  { shouldFillHoles: false },
);

/** The Old Corner Bookstore. */
const OLD_CORNER_BOOKSTORE = brailleDots(
  [
    "⠀⠀⣿⠀⣀⣀⣀⣀⣀⠀⣿⠀⠀",
    "⠀⠀⣩⢞⢕⢕⢕⢕⢕⢕⢍⠀⠀",
    "⢠⢞⢕⢕⢕⢕⢕⢕⢕⢕⢕⢕⡄",
    "⢸⡏⠉⣷⠉⢱⢕⡏⠉⣷⠉⢱⡇",
    "⢸⡝⠛⠓⠛⣵⠓⣝⡝⠓⠛⢳⡇",
    "⢸⣧⣤⣤⣤⣿⠀⣗⣧⣤⣤⣜⡇",
  ].join("\n"),
  { shouldFillHoles: false },
);

/** The Old South Meeting House, its tower at one end. */
const OLD_SOUTH = brailleDots(
  [
    "⠀⠀⢀⢇⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⣸⢽⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⣗⢕⡇⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
    "⠀⢤⢗⣕⢧⠄⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
    "⠀⢸⡇⠀⣿⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
    "⠐⣞⢝⢝⢝⡖⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
    "⠀⣷⠉⡍⢱⡇⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
    "⠀⣟⢤⢤⢜⢧⢟⢝⢝⢝⢝⢝⢝⢝⢝⢝⢝⢆",
    "⠀⣗⡏⠋⣗⢕⡵⢳⡵⢳⡵⢳⡵⢳⡵⢳⡵⢻",
    "⠀⣗⢧⢤⢗⢕⢇⣸⢇⣸⢇⣸⢇⣸⢇⣸⢇⣸",
    "⠀⣗⢕⢕⢕⢕⡵⢳⡵⢳⡵⢳⡵⢳⡵⢳⡵⢻",
    "⠀⣗⢕⢕⢕⢕⡇⢸⡇⢸⡇⢸⡇⢸⡇⢸⡇⢸",
    "⠀⣗⣕⣕⣕⣕⣝⣕⣝⣕⣝⣕⣝⣕⣝⣕⣝⣽",
  ].join("\n"),
  { shouldFillHoles: false },
);

/** The Old State House, the lion and unicorn on its gable. */
const OLD_STATE_HOUSE = brailleDots(
  [
    "⠀⠀⠀⠀⠀⠀⣠⡀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⢠⢞⢦⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⣾⠓⢻⡆⠀⠀⠀⠀",
    "⠀⠀⠀⠀⢀⢟⣤⣜⢇⠀⠀⠀⠀",
    "⠀⠀⠀⠀⢸⢽⠀⢸⢽⠀⠀⠀⠀",
    "⣀⠀⠀⢰⢞⢕⢝⢕⢝⢶⠀⠀⣀",
    "⢸⢝⢖⢞⢕⢕⢕⢕⢕⢝⢖⢝⡇",
    "⢸⠓⣕⡕⢳⡏⢩⠉⡗⢳⢵⠓⣽",
    "⢸⢤⢗⢧⢜⢧⣤⣤⢧⢜⢝⢤⢿",
    "⢸⠉⣗⡏⢱⡇⠀⠀⡏⢱⢵⠉⣿",
    "⢸⢖⢕⢕⢞⢕⠶⢖⢕⢞⢝⢖⢽",
    "⢸⣕⣕⣕⣕⣽⠀⢸⣕⣕⣕⣕⣽",
  ].join("\n"),
  { shouldFillHoles: false },
);

/** The Boston Massacre site: a ring of cobbles set in the street. */
const MASSACRE_SITE = brailleDots(["⢠⠂⠊⣨⢗⣅⠑⠐⡄", "⠙⠄⢄⢐⡽⡂⡠⠠⠃"].join("\n"), {
  shouldFillHoles: false,
});

/** Faneuil Hall, with the grasshopper on its cupola. */
const FANEUIL_HALL = brailleDots(
  [
    "⠀⠀⠀⠀⠀⠀⠀⠠⣠⣀⣢⡄⠀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⠀⠁⢸⠈⠀⠀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⠀⢰⢕⢵⠀⠀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⠀⣷⠉⢱⡇⠀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⢀⢟⢖⢞⢇⠀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⣀⣠⢤⢖⢞⢕⢕⢕⢕⢕⢝⢖⢦⢤⣀⡀⠀",
    "⢺⢝⣕⢕⢕⢕⢕⣕⢕⢕⢕⢕⣕⢕⢕⢕⢕⣝⡝",
    "⢸⡏⢸⢵⠁⣗⡏⢸⢵⠁⣗⡏⢸⢵⠁⣗⡏⢸⡇",
    "⢸⡝⢳⢵⠛⣕⡝⢳⢵⠛⣕⡝⢳⢵⠛⣕⡝⢳⡇",
    "⢸⣧⣜⣝⣤⣗⣧⣜⣽⠀⣗⣧⣜⣝⣤⣗⣧⣜⡇",
  ].join("\n"),
  { shouldFillHoles: false },
);

/** Paul Revere's house, its upper storey jutting out. */
const PAUL_REVERE_HOUSE = brailleDots(
  [
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣤⡄⠀⠀⠀",
    "⠀⠀⠀⠀⠀⢀⢤⢞⢦⢄⢗⡇⠀⠀⠀",
    "⠀⠀⢀⢤⢞⢕⢕⢕⢕⢕⢕⢧⢄⠀⠀",
    "⢤⢞⣕⣕⢕⢕⣕⣕⢕⢕⢕⣕⣕⢝⡦",
    "⢸⣽⣐⣂⢗⢽⣐⣂⢗⢕⢇⣒⣸⢕⡇",
    "⠈⢸⡕⣓⢳⢕⡕⠓⣕⡕⣓⢳⢕⡇⠁",
    "⠀⢸⣕⣖⣞⣕⡇⠀⣗⣕⣖⣞⣕⡇⠀",
  ].join("\n"),
  { shouldFillHoles: false },
);

/** Old North Church. */
const OLD_NORTH = brailleDots(
  [
    "⠀⠀⠀⠀⠀⢠⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⣜⡄⠀⠀⠀⠀",
    "⠀⠀⠀⠀⢀⢗⢇⠀⠀⠀⠀",
    "⠀⠀⠀⠀⢸⢕⢽⠀⠀⠀⠀",
    "⠀⠀⠀⠀⢸⢕⢽⠀⠀⠀⠀",
    "⠀⠀⠀⠀⣗⢕⢕⡇⠀⠀⠀",
    "⠀⠀⠀⢀⢟⢖⢞⢇⠀⠀⠀",
    "⠀⠀⠀⢸⠉⢱⠉⢹⠀⠀⠀",
    "⠀⠀⠀⣸⣀⣸⣀⣸⡀⠀⠀",
    "⠀⠀⠀⣗⢵⠳⢳⢕⡇⠀⠀",
    "⠀⠀⠀⣗⢽⣀⣸⢕⡇⠀⠀",
    "⢠⢤⢔⢕⢕⢕⢕⢕⢕⢤⢤",
    "⢸⡏⢱⢕⢕⢕⢕⢕⢵⠉⣿",
    "⢸⢕⢞⢕⢕⢕⢕⢕⢝⢖⢽",
    "⢸⢕⢕⢕⢕⢕⢕⢕⢕⢕⢽",
    "⢸⣕⣕⣕⣽⠀⢸⣕⣕⣕⣽",
  ].join("\n"),
  { shouldFillHoles: false },
);

/** Copp's Hill Burying Ground. */
const COPPS_HILL = brailleDots(
  [
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣔⢜⢕⢦",
    "⠀⠀⠀⠀⠀⢀⠀⠀⠀⡀⠀⠸⣮⣳⢕⢝",
    "⠀⠀⣠⡀⠀⣗⡇⠀⢸⢽⠀⢰⢵⢱⡏⠁",
    "⠀⠀⣗⢇⣠⠷⠕⠲⠚⠝⢤⢜⡽⠸⠇⠀",
    "⡠⠴⠊⠃⠀⠀⠀⠀⠀⠀⠀⠀⠉⠱⠢⣄",
  ].join("\n"),
  { shouldFillHoles: false },
);

/** USS Constitution, afloat. */
const CONSTITUTION = brailleDots(
  [
    "⠀⠀⠀⠀⠀⠀⢰⣖⣶⠀⠀⠀⡇⠀⠀⠀⠀⢀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⢤⣜⣤⠄⠀⠈⠛⡝⠋⠀⠀⠀⢸⢆⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⢸⠀⠀⢀⣀⣀⢇⣀⣀⠀⠙⢳⠓⠣⡀⠀⠀⠀",
    "⠀⠀⠀⠀⠲⠶⢞⠶⠶⠂⠉⠉⡏⠉⠁⣀⣀⣸⣀⣀⡑⡄⠀⠀",
    "⠀⠀⠀⠀⠀⠀⢸⠀⠠⣤⢤⣤⢧⣤⣤⡬⠉⢱⠉⠉⠀⠈⢆⠀",
    "⠀⠀⠀⠙⠛⠛⢳⠛⠛⠓⠁⠀⡇⠀⢤⣤⣤⣜⣤⣤⣤⠄⠀⢣",
    "⢰⠀⠀⠀⠀⠀⢸⠐⠶⠶⠶⠶⡵⠶⠶⠶⠖⢸⠀⠀⠀⠀⢠⠃",
    "⠚⣖⣖⢖⣖⣖⢞⣖⣖⢖⣖⣖⢕⣖⣖⢖⣖⣞⢖⣖⣖⣖⢵⠂",
    "⠀⠙⢖⢕⢞⢖⢕⢞⢖⢕⢞⢖⢕⢞⢖⢕⢞⢖⢕⢞⢖⢖⠏⠀",
    "⠤⢄⠀⣉⡩⠉⠭⢍⠉⣉⡩⠉⠭⢍⠉⣉⡩⠉⠭⢍⠉⣉⡠⠀",
  ].join("\n"),
  { shouldFillHoles: false },
);

/** The Bunker Hill Monument on its hill. */
const BUNKER_HILL = brailleDots(
  [
    "⠀⠀⠀⠀⠀⠀⢀⢄⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⢰⢕⣕⢵⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⢸⢧⢤⢿⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⢸⢕⢕⢽⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⢸⢕⢕⢽⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⣜⢕⢕⢝⡄⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⣗⢕⢕⢕⡇⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⣗⢕⢕⢕⡇⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⣗⢕⢕⢕⡇⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⣗⢕⢕⢕⡇⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⣗⢕⢕⢕⡇⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⣗⢕⢕⢕⡇⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⣗⢕⢕⢕⡇⠀⠀⠀⠀",
    "⠀⠀⠀⠀⢠⢗⢕⢕⢕⢧⠀⠀⠀⠀",
    "⠀⠀⠀⠀⣜⢕⢕⢕⢕⢝⡄⠀⠀⠀",
    "⠀⠀⢀⣠⢭⢗⢕⢕⢕⢭⢅⡀⠀⠀",
    "⣠⢞⢕⢕⢕⢕⢕⢕⢕⢕⢕⢝⢕⢄",
  ].join("\n"),
  { shouldFillHoles: false },
);

type Point = readonly [number, number];

interface Site {
  art: BrailleDots;
  /** Spots in the art that glow and flicker. */
  lights: readonly Point[];
}

/** A stop on the trail and where it is. */
interface Stop extends Site {
  lat: number;
  lng: number;
}

function stop(
  art: BrailleDots,
  lat: number,
  lng: number,
  lights: readonly Point[] = [],
): Stop {
  return { art, lights, lat, lng };
}

/** The two lanterns in Old North's steeple. */
const OLD_NORTH_LANTERNS: readonly Point[] = [
  [9, 31],
  [9, 32],
  [13, 31],
  [13, 32],
];

/** The trail's sixteen stops, in order. */
const STOPS: readonly Stop[] = [
  stop(COMMON, 42.3555, -71.0636),
  stop(STATE_HOUSE, 42.3587, -71.0638),
  stop(PARK_STREET_CHURCH, 42.3567, -71.062),
  stop(GRANARY, 42.3574, -71.0614),
  stop(KINGS_CHAPEL, 42.3581, -71.0602),
  stop(FRANKLIN, 42.3577, -71.0593),
  stop(OLD_CORNER_BOOKSTORE, 42.3575, -71.05855),
  stop(OLD_SOUTH, 42.3571, -71.0586),
  stop(OLD_STATE_HOUSE, 42.3588, -71.0576),
  stop(MASSACRE_SITE, 42.35865, -71.0573),
  stop(FANEUIL_HALL, 42.36, -71.0565),
  stop(PAUL_REVERE_HOUSE, 42.3637, -71.0536),
  stop(OLD_NORTH, 42.3663, -71.0544, OLD_NORTH_LANTERNS),
  stop(COPPS_HILL, 42.3672, -71.0563),
  stop(CONSTITUTION, 42.3724, -71.0566),
  stop(BUNKER_HILL, 42.3763, -71.0608),
];

/** The trail through the streets: a stop's index where it reaches one, else a [lat, lng] on the way. */
const ROUTE: readonly (number | Point)[] = [
  0,
  [42.357, -71.064],
  [42.3582, -71.064],
  1,
  [42.3583, -71.0627],
  2,
  3,
  [42.358, -71.0606],
  4,
  5,
  6,
  7,
  [42.3578, -71.0583],
  8,
  9,
  [42.3594, -71.0569],
  10,
  [42.3612, -71.0566],
  [42.3622, -71.0556],
  [42.3632, -71.054],
  11,
  [42.3648, -71.0538],
  12,
  [42.3669, -71.0552],
  13,
  [42.368, -71.0575],
  [42.369, -71.0592],
  [42.3715, -71.0607],
  [42.3727, -71.059],
  14,
  [42.374, -71.0585],
  [42.3752, -71.06],
  15,
];

/** Dot spacing in CSS px: finer when the map has less room. */
const PITCH = { roomy: 3, tight: 2 } as const;
/** The room the map needs for the roomy spacing, in CSS px. */
const ROOMY = { width: 640, height: 520 } as const;

/** Kept clear: the header at the top, and the ground along the bottom (at least, or as a share). */
const HEADER_PX = 100;
const GROUND = { px: 96, share: 0.14 } as const;
/** In dots: the edge margin, the gap between a stop and the trail under it, and around each stop. */
const MARGIN = 6;
const STAND_GAP = 2;
const ROOM = 2;
/**
 * How far the map is evened out (0 is true to scale, 1 spaces the stops evenly), so the stops packed
 * into downtown get room while keeping their order north to south and east to west.
 */
const EVEN_OUT = 0.65;
/** Rounds of nudging stops apart, and how hard each is drawn back to its spot on the map. */
const SETTLE_ROUNDS = 240;
const HOME_PULL = 0.03;

/** The About globe as GlobeStage lays it out (centre and radius as shares of the page), stacked and not. */
const GLOBE = {
  wide: { across: 0.26, down: 0.5, ofHeight: 0.32, ofWidth: 0.22 },
  stacked: { across: 0.5, down: 0.3, ofHeight: 0.2, ofWidth: 0.34 },
} as const;
const STACKED_PX = 768;
const GLOBE_CLEARANCE_PX = 8;

/** The route's corner radius and sampling step, in dots. */
const CORNER = 4;
const SAMPLE = 0.25;

/** The trail draws itself over `DRAW_SECONDS`; each stop builds bottom up as it arrives. */
const DRAW_SECONDS = 20;
const BUILD_SECONDS = 1.2;
const HEAD = 6;
/** Then a walker goes along it every so often, lighting the trail and each stop as they pass. */
const WALK = { seconds: 16, rest: 6, reach: 12, stopReach: 30 } as const;
const ALPHA = { trail: 0.7, site: 0.55, glow: 0.6 } as const;
const LIGHT_SIZE = 1.4;

/** Steps of strength dots are drawn in (one path each). */
const ALPHA_STEPS = 8;

interface SiteDot {
  column: number;
  row: number;
  /** 0–1: when it goes up as its stop builds, from the bottom. */
  rank: number;
}

interface LaidSite {
  dots: readonly SiteDot[];
  lights: readonly Point[];
  /** How far along the route it stands, in dots. */
  stop: number;
}

interface TrailDot {
  column: number;
  row: number;
  /** How far along the route it is, in dots. */
  at: number;
}

interface Layout {
  pitch: number;
  sites: readonly LaidSite[];
  trail: readonly TrailDot[];
  length: number;
}

/** Deterministic 0–1 scatter per dot. */
function scatter(x: number, y: number): number {
  const value = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
  return value - Math.floor(value);
}

function distance([fromX, fromY]: Point, [toX, toY]: Point): number {
  return Math.hypot(toX - fromX, toY - fromY);
}

function toward(from: Point, to: Point, reach: number): Point {
  const share = reach / Math.max(distance(from, to), 1e-6);
  return [
    from[0] + (to[0] - from[0]) * share,
    from[1] + (to[1] - from[1]) * share,
  ];
}

/**
 * A 0–1 scale along one axis that evens out the stops: each stop's value goes partway from its
 * true place towards an even spacing, and anything between is interpolated, so order is kept.
 */
function evenScale(values: readonly number[]): (value: number) => number {
  const sorted = [...new Set(values)].sort((a, b) => a - b);
  const first = sorted[0] ?? 0;
  const last = sorted.at(-1) ?? 1;
  const span = last - first || 1;
  const knots = sorted.map((value, index): Point => [
    value,
    (1 - EVEN_OUT) * ((value - first) / span) +
      EVEN_OUT * (index / Math.max(1, sorted.length - 1)),
  ]);
  return (value) => {
    // The stretch between knots it falls in, carried on past the ends.
    const found = knots.findIndex(([at]) => at > value);
    const index = found === -1 ? knots.length - 1 : Math.max(found, 1);
    const lower = knots[index - 1];
    const upper = knots[index];
    if (lower === undefined || upper === undefined) return 0;
    const [fromAt, fromScaled] = lower;
    const [toAt, toScaled] = upper;
    return (
      fromScaled +
      ((value - fromAt) * (toScaled - fromScaled)) / (toAt - fromAt)
    );
  };
}

const ACROSS = evenScale(STOPS.map(({ lng }) => lng));
const DOWN = evenScale(STOPS.map(({ lat }) => -lat));

/** 0–1 across and down the map (north up), evened out. */
function onMap([lat, lng]: Point): Point {
  return [ACROSS(lng), DOWN(-lat)];
}

interface Area {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

/** Where a stop stands: its foot on the trail (`x`, `y`) and the box it takes up, all in dots. */
interface Standing {
  stop: Stop;
  x: number;
  y: number;
  homeX: number;
  homeY: number;
}

function boxOf({ stop: { art }, x, y }: Standing) {
  return {
    left: x - art.columns / 2 - ROOM,
    right: x + art.columns / 2 + ROOM,
    top: y - STAND_GAP - art.rows - ROOM,
    bottom: y + ROOM,
  };
}

/** Nudges overlapping stops apart, while drawing each back towards its spot. */
function settle(standings: Standing[], area: Area) {
  for (let round = 0; round < SETTLE_ROUNDS; round++) {
    for (const [index, one] of standings.entries()) {
      for (const other of standings.slice(index + 1)) {
        const a = boxOf(one);
        const b = boxOf(other);
        const overlapX = Math.min(a.right, b.right) - Math.max(a.left, b.left);
        const overlapY = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
        if (overlapX <= 0 || overlapY <= 0) continue;
        if (overlapX < overlapY) {
          const push = (one.x < other.x ? -overlapX : overlapX) / 2;
          one.x += push;
          other.x -= push;
        } else {
          const push = (one.y < other.y ? -overlapY : overlapY) / 2;
          one.y += push;
          other.y -= push;
        }
      }
    }
    for (const standing of standings) {
      standing.x += (standing.homeX - standing.x) * HOME_PULL;
      standing.y += (standing.homeY - standing.y) * HOME_PULL;
      const { art } = standing.stop;
      standing.x = Math.max(
        area.left + art.columns / 2,
        Math.min(area.right - art.columns / 2, standing.x),
      );
      standing.y = Math.max(
        area.top + art.rows + STAND_GAP,
        Math.min(area.bottom, standing.y),
      );
    }
  }
}

function lay({ stop: { art, lights }, x, y }: Standing, at: number): LaidSite {
  const column = Math.round(x - art.columns / 2);
  const row = Math.round(y) - STAND_GAP - art.rows;
  return {
    dots: art.points.map(([dotX, dotY]) => ({
      column: column + dotX,
      row: row + dotY,
      rank:
        ((art.rows - 1 - dotY) / art.rows) * 0.85 +
        scatter(column + dotX, row + dotY) * 0.15,
    })),
    lights: lights.map(([dotX, dotY]) => [column + dotX, row + dotY] as const),
    stop: at,
  };
}

interface RoutePoint {
  x: number;
  y: number;
  at: number;
}

/** The route through `waypoints`, its corners rounded, as closely spaced points. */
function traceRoute(waypoints: readonly Point[]): RoutePoint[] {
  const points: RoutePoint[] = [];
  function push([x, y]: Point) {
    const last = points.at(-1);
    const at =
      last === undefined ? 0 : last.at + Math.hypot(x - last.x, y - last.y);
    points.push({ x, y, at });
  }
  function line(from: Point, to: Point) {
    const steps = Math.max(1, Math.ceil(distance(from, to) / SAMPLE));
    for (let step = 1; step <= steps; step++) {
      const t = step / steps;
      push([from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t]);
    }
  }
  function curve(from: Point, via: Point, to: Point) {
    const steps = Math.max(
      1,
      Math.ceil((distance(from, via) + distance(via, to)) / SAMPLE),
    );
    for (let step = 1; step <= steps; step++) {
      const t = step / steps;
      const a = (1 - t) * (1 - t);
      const b = 2 * t * (1 - t);
      const c = t * t;
      push([
        a * from[0] + b * via[0] + c * to[0],
        a * from[1] + b * via[1] + c * to[1],
      ]);
    }
  }

  const [first, ...rest] = waypoints;
  if (first === undefined) return points;
  push(first);
  let cursor = first;
  let previous = first;
  for (const [index, corner] of rest.entries()) {
    const next = rest[index + 1];
    if (next === undefined) {
      line(cursor, corner);
      break;
    }
    const reach = Math.min(
      CORNER,
      distance(previous, corner) / 2,
      distance(corner, next) / 2,
    );
    const entry = toward(corner, previous, reach);
    const exit = toward(corner, next, reach);
    line(cursor, entry);
    curve(entry, corner, exit);
    cursor = exit;
    previous = corner;
  }
  return points;
}

/** The route as a line two dots wide, each dot keeping how far along it first comes; none under a stop. */
function trailDots(
  route: readonly RoutePoint[],
  sites: readonly LaidSite[],
): TrailDot[] {
  const key = (column: number, row: number) =>
    `${String(column)},${String(row)}`;
  const covered = new Set<string>();
  for (const { dots } of sites) {
    const spans = new Map<number, { from: number; to: number }>();
    for (const { column, row } of dots) {
      const span = spans.get(row);
      spans.set(row, {
        from: Math.min(span?.from ?? column, column),
        to: Math.max(span?.to ?? column, column),
      });
    }
    for (const [row, { from, to }] of spans) {
      for (let column = from - 1; column <= to + 1; column++) {
        covered.add(key(column, row));
      }
    }
  }
  const dots = new Map<string, TrailDot>();
  for (const { x, y, at } of route) {
    for (const dx of [-0.5, 0.5]) {
      for (const dy of [-0.5, 0.5]) {
        const column = Math.floor(x + dx);
        const row = Math.floor(y + dy);
        const spot = key(column, row);
        if (!dots.has(spot) && !covered.has(spot)) {
          dots.set(spot, { column, row, at });
        }
      }
    }
  }
  return [...dots.values()].sort((a, b) => a.at - b.at);
}

/** How far along the route the point nearest `point` is. */
function nearestAt(route: readonly RoutePoint[], [x, y]: Point): number {
  let nearest = Infinity;
  let at = 0;
  for (const point of route) {
    const gap = Math.hypot(point.x - x, point.y - y);
    if (gap < nearest) {
      nearest = gap;
      at = point.at;
    }
  }
  return at;
}

/**
 * The room the globe leaves, in CSS px: right of it beside the story, below it when stacked; always
 * below the header and above the ground.
 */
function openRoom(width: number, height: number): Area {
  const top = HEADER_PX;
  const bottom = height - Math.max(GROUND.px, height * GROUND.share);
  const isStacked = width < STACKED_PX;
  const shape = isStacked ? GLOBE.stacked : GLOBE.wide;
  const radius = Math.min(height * shape.ofHeight, width * shape.ofWidth);
  return isStacked
    ? {
        left: 0,
        right: width,
        top: Math.max(top, height * shape.down + radius + GLOBE_CLEARANCE_PX),
        bottom,
      }
    : {
        left: width * shape.across + radius + GLOBE_CLEARANCE_PX,
        right: width,
        top,
        bottom,
      };
}

/**
 * The trail as a map filling the room the globe leaves, stretched to fit, its stops then nudged
 * apart where they'd overlap.
 */
function layOut(width: number, height: number): Layout {
  const room = openRoom(width, height);
  const isRoomy =
    room.right - room.left >= ROOMY.width &&
    room.bottom - room.top >= ROOMY.height;
  const pitch = isRoomy ? PITCH.roomy : PITCH.tight;
  const area: Area = {
    left: Math.ceil(room.left / pitch) + MARGIN,
    right: Math.floor(room.right / pitch) - MARGIN,
    top: Math.ceil(room.top / pitch),
    bottom: Math.floor(room.bottom / pitch),
  };

  // The map's own corners leave room for the stops at its edges to stand.
  const tallest = Math.max(...STOPS.map(({ art }) => art.rows));
  const widest = Math.max(...STOPS.map(({ art }) => art.columns));
  const fit = ([across, down]: Point): Point => [
    area.left + widest / 2 + across * (area.right - area.left - widest),
    area.top +
      (tallest + STAND_GAP) +
      down * (area.bottom - area.top - (tallest + STAND_GAP)),
  ];
  const standings = STOPS.map((stop): Standing => {
    const [x, y] = fit(onMap([stop.lat, stop.lng]));
    return { stop, x, y, homeX: x, homeY: y };
  });
  settle(standings, area);

  // Between stops the route moves with them, sharing their nudges by how far along it is.
  const places = ROUTE.map((point) =>
    typeof point === "number" ? point : fit(onMap(point)),
  );
  const waypoints = places.map((place, index): Point => {
    if (typeof place === "number") {
      const standing = standings[place];
      return standing === undefined ? [0, 0] : [standing.x, standing.y];
    }
    const before = places
      .slice(0, index)
      .findLastIndex((p) => typeof p === "number");
    const afterOffset = places
      .slice(index + 1)
      .findIndex((p) => typeof p === "number");
    const after = afterOffset === -1 ? -1 : index + 1 + afterOffset;
    const shift = (at: number): Point => {
      const stopIndex = places[at];
      const standing =
        typeof stopIndex === "number" ? standings[stopIndex] : undefined;
      return standing === undefined
        ? [0, 0]
        : [standing.x - standing.homeX, standing.y - standing.homeY];
    };
    const share =
      before === -1 || after === -1 ? 0 : (index - before) / (after - before);
    const [fromX, fromY] = before === -1 ? shift(after) : shift(before);
    const [toX, toY] = after === -1 ? shift(before) : shift(after);
    return [
      Math.max(
        area.left,
        Math.min(area.right, place[0] + fromX + (toX - fromX) * share),
      ),
      Math.max(
        area.top,
        Math.min(area.bottom, place[1] + fromY + (toY - fromY) * share),
      ),
    ];
  });
  const route = traceRoute(waypoints);
  const sites = standings.map((standing) =>
    lay(standing, nearestAt(route, [standing.x, standing.y])),
  );
  return {
    pitch,
    sites,
    trail: trailDots(route, sites),
    length: route.at(-1)?.at ?? 0,
  };
}

/** Dots gathered by strength, to fill a path per step. */
class DotBatch {
  private readonly paths = Array.from(
    { length: ALPHA_STEPS },
    () => new Path2D(),
  );

  constructor(private readonly pitch: number) {}

  add(column: number, row: number, alpha: number, size = 1) {
    if (alpha <= 0) return;
    const step = Math.min(ALPHA_STEPS - 1, Math.ceil(alpha * ALPHA_STEPS) - 1);
    const path = this.paths[step];
    if (path === undefined) return;
    addDot(
      path,
      (column + 0.5) * this.pitch,
      (row + 0.5) * this.pitch,
      this.pitch * DOT_RADIUS * size,
    );
  }

  fill(context: CanvasRenderingContext2D) {
    this.paths.forEach((path, step) => {
      context.globalAlpha = (step + 1) / ALPHA_STEPS;
      context.fill(path);
    });
    context.globalAlpha = 1;
  }
}

/** The finished picture, to copy in each frame once it's drawn. */
function paintFinished(layout: Layout, size: SceneSize): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = Math.ceil(size.width * size.ratio);
  canvas.height = Math.ceil(size.height * size.ratio);
  const context = canvas.getContext("2d");
  if (context === null) throw new Error("Expected a 2D canvas for Boston");
  context.scale(size.ratio, size.ratio);
  context.fillStyle = size.colour;
  const batch = new DotBatch(layout.pitch);
  for (const { dots } of layout.sites) {
    for (const dot of dots) batch.add(dot.column, dot.row, ALPHA.site);
  }
  for (const dot of layout.trail) batch.add(dot.column, dot.row, ALPHA.trail);
  batch.fill(context);
  return canvas;
}

/** A light's strength now: a candle's flicker, or steady when still. */
function flicker(seconds: number | undefined, index: number): number {
  if (seconds === undefined) return 1;
  const slow = 0.5 + 0.5 * Math.sin(seconds * 3.1 + index * 2.3);
  const quick = 0.5 + 0.5 * Math.sin(seconds * 7.7 + index * 1.7);
  return 0.55 + 0.45 * slow * quick;
}

function addLights(
  batch: DotBatch,
  sites: readonly LaidSite[],
  seconds: number | undefined,
) {
  for (const { lights } of sites) {
    for (const [index, [column, row]] of lights.entries()) {
      batch.add(column, row, flicker(seconds, index), LIGHT_SIZE);
    }
  }
}

/** The route, drawing itself and building its stops, then walked; `seconds` undefined when still. */
function drawRoute(
  context: CanvasRenderingContext2D,
  layout: Layout,
  finished: HTMLCanvasElement,
  size: SceneSize,
  seconds: number | undefined,
) {
  const batch = new DotBatch(layout.pitch);
  const builtAt = (stop: number) => (stop / layout.length) * DRAW_SECONDS;
  const isFinished =
    seconds === undefined || seconds >= DRAW_SECONDS + BUILD_SECONDS;
  if (isFinished) {
    context.drawImage(finished, 0, 0, size.width, size.height);
    if (seconds !== undefined)
      addWalker(batch, layout, seconds - DRAW_SECONDS - BUILD_SECONDS);
    addLights(batch, layout.sites, seconds);
    batch.fill(context);
    return;
  }

  const head = (seconds / DRAW_SECONDS) * layout.length;
  for (const dot of layout.trail) {
    if (dot.at > head) break;
    batch.add(dot.column, dot.row, head - dot.at < HEAD ? 1 : ALPHA.trail);
  }
  for (const site of layout.sites) {
    const built = (seconds - builtAt(site.stop)) / BUILD_SECONDS;
    if (built <= 0) continue;
    for (const dot of site.dots) {
      if (dot.rank < built) batch.add(dot.column, dot.row, ALPHA.site);
    }
    if (built >= 1) addLights(batch, [site], seconds);
  }
  batch.fill(context);
}

/** Someone walking the finished trail: it brightens around them, and each stop as they pass. */
function addWalker(batch: DotBatch, layout: Layout, sinceFinished: number) {
  const walked = sinceFinished % (WALK.seconds + WALK.rest);
  if (walked > WALK.seconds) return;
  const at = (walked / WALK.seconds) * layout.length;
  for (const dot of layout.trail) {
    const near = 1 - Math.abs(dot.at - at) / WALK.reach;
    if (near > 0) batch.add(dot.column, dot.row, near);
  }
  for (const site of layout.sites) {
    const glow = (1 - Math.abs(site.stop - at) / WALK.stopReach) * ALPHA.glow;
    if (glow <= 0) continue;
    for (const dot of site.dots) batch.add(dot.column, dot.row, glow);
  }
}

function makeBostonScene(): Scene {
  let size: SceneSize | undefined;
  let layout: Layout | undefined;
  let finished: HTMLCanvasElement | undefined;
  // Still until it first moves on, so with reduced motion it shows the finished trail.
  let hasAdvanced = false;

  return {
    resize(next) {
      size = next;
      layout = layOut(next.width, next.height);
      finished = paintFinished(layout, next);
    },
    advance() {
      hasAdvanced = true;
    },
    draw(context, seconds) {
      if (size === undefined || layout === undefined || finished === undefined)
        return;
      const now = hasAdvanced ? seconds : undefined;
      drawRoute(context, layout, finished, size, now);
    },
  };
}

interface BostonSceneProps {
  isShown: boolean;
}

/** Boston's background: the Freedom Trail as a map, drawing itself past its sixteen stops. */
export function BostonScene({ isShown }: BostonSceneProps) {
  return (
    <PlaceScene
      isShown={isShown}
      colour="var(--theme-place-boston-default)"
      makeScene={makeBostonScene}
    />
  );
}
