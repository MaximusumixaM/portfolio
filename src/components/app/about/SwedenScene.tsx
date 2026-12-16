import { brailleDots, type BrailleDots } from "./BrailleArt";
import { addDot, DOT_RADIUS, PlaceScene, type Scene } from "./PlaceScene";

/** The Vasa, bow to the left: its hull, masts, rigging and tops, which hold still. */
const VASA_HULL = brailleDots(
  [
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢸⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⡇⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠘⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠇⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣀⠤⠔⠊⠉⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢸⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠐⠊⠉⠀⠀⠀⠀⠀⠀⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢸⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⠔⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⠔⠀⠐⠺⠖⠂⠀⠀⠀⠀⠀⠀⠀⢀⣀⡀⣼⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⡠⠊⠀⠀⠀⣀⣤⣀⠀⠀⠀⠀⠀⠀⠀⡠⠋⠀⠀⠀⠀⠀⠀⠀⠀⠔⠒⠂⠈⠉⠁⠀⠀⠸⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⢸⠀⠀⠀⠀⠀⠀⠀⢀⠜⠀⠀⠀⠀⠀⠀⠉⠀⠀⠀⠀⠀⠀⢀⠜⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⡄⠀⠀⠀⠀",
    "⠀⠀⢸⠀⠀⠀⠀⠀⠀⡔⠁⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⡠⠁⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⡇⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⡠⠊⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⠎⠀⠀⠀⠀⠀⠀⢠⠲⢶⠶⠆⢆⠀⠀⠀⠀⠀⠀⠀⠀⣄⣠⣀⢠⠀⠀⠀⡇⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⢀⠜⠀⠀⠀⠀⠀⠀⠀⠀⠀⠞⠒⠟⠒⠇⠰⠁⠀⠀⠀⠀⠀⠀⠀⠈⠀⠀⠀⠀⠈⠀⠐⠀⠀⠀⠀⠀⡸⠉⢹⠉⠀⠀⠀⠀⡇⠀⠀⠀⠀",
    "⠀⠀⢀⠀⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢠⠃⠀⠀⠀⠀⠀⠀⠀⠃⠀⠀⠀⠀",
    "⠀⢀⣼⣎⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⡎⠀⠀⠀⠀⠀⠀⠀⠀⢰⣦⠀⠀⠀",
    "⠀⠀⠈⠙⠲⠤⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⠀⠀⠀⢀⠀⠀⠀⠀⠀⡄⠀⣀⣘⣠⣤⣤⣤⣤⣤⣄⣰⣀⣿⣿⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣆⣔⣀⣀⣆⣀⣀⣀⣸⡀⠀⠀⠀⠀⡇⠀⠀⠀⢸⣤⣤⣴⣶⣾⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣏⣹⣉⣿⡟⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣀⣠⣦⣄⣿⣿⣿⣿⣿⣿⣿⣿⣿⣷⣤⣤⣤⣬⣤⣤⣤⣤⣼⣿⣧⣤⣿⣿⣤⣿⣿⣧⣼⣿⣧⣼⣿⣿⣿⣿⣿⣿⡇⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠰⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣏⣹⣿⣿⣉⣿⣿⣉⣹⣿⣏⣹⣿⣿⣉⣿⣿⣉⣿⣿⣏⣹⣿⣏⣉⣿⣿⣉⣿⣿⣏⣹⣿⣏⣹⣿⡇⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⠈⠉⠙⠛⠛⢿⣿⣿⣿⣿⣿⡋⣻⣿⡏⢹⣿⣿⠉⣿⣿⡋⣿⣿⡏⢹⣿⣟⢙⣿⣿⠉⣿⣿⡏⢹⣿⡏⢹⣿⣿⠉⣿⣿⣿⠃⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠙⢿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⠃⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠙⠛⠿⢿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⡿⠋⠀⠀⠀⠀⠀",
  ].join("\n"),
);

/** Its set sails, which ripple. */
const VASA_SAILS = brailleDots(
  [
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⣠⣤⣤⣀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⣾⣿⣿⣿⣿⣧⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⣿⣿⣿⣿⣧⠀⠀⠀⠀⠀⠀⠀⠀⠸⣿⣿⣿⣿⣿⣿⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢼⣿⣿⣿⣿⣿⡆⠀⠀⠀⠀⠀⠀⠀⠀⠿⢿⣿⣿⠿⠏⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢸⣿⣿⣿⣿⣿⠃⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠉⠙⠛⠉⠉⠀⠀⠀⠀⠀⠀⠀⢀⣾⣿⣿⣿⣿⣿⣿⣧⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣠⣤⣤⣤⣤⣤⡄⠀⠀⠀⠀⠀⠀⢼⣿⣿⣿⣿⣿⣿⣿⣿⡇⠀⠀⠀⠀⢠⣿⣿⣿⣿⣿⡆⠀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢰⣿⣿⣿⣿⣿⣿⣿⡄⠀⠀⠀⠀⠀⢸⣿⣿⣿⣿⣿⣿⣿⣿⠁⠀⠀⠀⠀⢸⣿⣿⣿⣿⣿⡟⠀⠀⠀⠀⠀⠀⠀",
    "⢰⣿⣿⣿⣷⠀⠀⠀⠀⠀⠀⠀⠀⠀⠈⠿⣿⣿⣿⣿⣿⠿⠀⠀⠀⠀⠀⠀⠀⠀⠀⠉⠉⠉⠉⠀⠀⠀⠀⠀⠀⠀⠀⠉⠙⠛⠋⠉⠁⢀⡀⠀⠀⠀⠀⠀",
    "⢻⣿⣿⣿⣿⡇⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣴⣶⣶⣶⣶⣶⣶⣶⣶⣆⠀⠀⠀⠀⠀⠀⠀⠀⣀⣤⣾⣿⣧⠀⠀⠀⠀⠀",
    "⠘⠛⠿⠟⠛⠀⠀⠀⠀⠀⠀⠀⠀⠀⣼⣿⣿⣿⣿⣿⣿⣿⡆⠀⠀⠀⠀⣸⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⡆⠀⠀⠀⠀⠀⢀⣼⣿⣿⣿⣿⣿⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢰⣿⣿⣿⣿⣿⣿⣿⣿⣿⠀⠀⠀⠀⢹⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⠇⠀⠀⠀⠀⢠⣾⣿⣿⣿⣿⣿⣿⡆⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⢀⣀⣀⣀⣀⠀⠀⠀⣿⣿⣿⣿⣿⣿⣿⣿⡟⠀⠀⠀⠀⠘⠛⠛⠿⠿⠿⠿⠿⠿⠛⠛⠀⠀⠀⠀⠐⠛⠛⠛⠛⠋⠉⠉⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⣼⣿⣿⣿⣿⣿⣷⠀⠀⠀⠀⠀⠈⠉⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠘⠛⠛⠛⠛⠛⠛⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
  ].join("\n"),
);

/** Its flags, which flutter. */
const VASA_FLAGS = brailleDots(
  [
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣀⣀⣀⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠛⠛⠓⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢸⡿⠿⠇⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠿⠿⠯⠀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠿⠿⠿⠅⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢠⣤⣤⣀⡀",
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠸⠿⠿⠿⠄",
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
    "⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
  ].join("\n"),
);

/** The row the water comes up to; the hull below it is hidden. */
const WATERLINE_ROW = 76;

/** Rows from here down are the hull, cleared of the sea behind it. */
const HULL_FROM_ROW = 63;

/** The gilded stern, where the ship glints. */
const STERN = { fromColumn: 96, fromRow: 59, toRow: 74 };

const STERN_POINTS = VASA_HULL.points.filter(
  ([x, y]) => x >= STERN.fromColumn && y >= STERN.fromRow && y <= STERN.toRow,
);

/** The sea's dot spacing, and the ship's (smaller on narrow screens), in CSS px. */
const SEA_PITCH = 3;
const SHIP_PITCH = { wide: 3, narrow: 2 };
const WIDE_PX = 768;

/** The horizon, and where the sea fades out above the ground, as shares of the screen's height. */
const HORIZON = 0.28;
const SEA_END = 0.86;

/** Rows of crests rolling in from the horizon, and the seconds each takes to come all the way. */
const CREST_ROWS = 18;
const ROLL_IN_SECONDS = 60;

/** How far the swell has to rise before it shows as a crest (the rest is flat water, left empty). */
const CREST = 0.55;

/** At the near edge: a crest's spacing and height, and its drift right in px a second. */
const NEAR_CREST = { spacing: 220, height: 9, drift: 14 };

/** Where the ship sits: towards the top right on wide screens, centred on narrow; its top below the tabs. */
const SHIP_ACROSS = { wide: 0.76, narrow: 0.5 };
const SHIP_TOP_PX = 120;

/** The least the ship's water line sits below the horizon, in px (on tall screens the horizon rises to it). */
const SHIP_OUT_PX = 60;

const BOB = { px: 3, seconds: 3.2 };
const ROLL = { degrees: 1.6, seconds: 4.3 };

/** The sails' ripple, in grid spacings and radians a second; the flags flutter faster. */
const RIPPLE = { reach: 0.35, speed: 3 };
const FLUTTER = { reach: 0.45, speed: 6 };

/** The seconds between the stern's glints, and how long one lasts. */
const GLINT_EVERY = { min: 4, max: 9 };
const GLINT_SECONDS = 0.9;

/** Its arms' longest reach, in dots. */
const GLINT_REACH = 3;

interface Sea {
  horizon: number;
  end: number;
}

/** A row's distance out (0 at the horizon) to its height on screen: rows bunch up far away. */
function seaY(sea: Sea, depth: number): number {
  return sea.horizon + (sea.end - sea.horizon) * depth * depth;
}

/** The depth of a point on screen, the inverse of `seaY`. */
function seaDepth(sea: Sea, y: number): number {
  return Math.sqrt(Math.max(0, (y - sea.horizon) / (sea.end - sea.horizon)));
}

function drawHorizon(
  context: CanvasRenderingContext2D,
  sea: Sea,
  width: number,
) {
  const y = (Math.round(sea.horizon / SEA_PITCH) + 0.5) * SEA_PITCH;
  context.globalAlpha = 0.6;
  context.beginPath();
  for (let column = 0; column * SEA_PITCH < width; column += 2) {
    addDot(context, (column + 0.5) * SEA_PITCH, y, SEA_PITCH * DOT_RADIUS);
  }
  context.fill();
  context.globalAlpha = 1;
}

interface CrestRow {
  depth: number;
  /** Its own spacing (a share of the usual) and phases, so rows differ. */
  stretch: number;
  phase: number;
  swellPhase: number;
  chopPhase: number;
}

const ROW_LOOKS = Array.from({ length: CREST_ROWS }, (_, row) => ({
  stretch: 0.7 + ((row * 0.618) % 1) * 0.7,
  // The golden angle and others, so neighbouring rows' crests don't line up.
  phase: row * 2.399,
  swellPhase: row * 1.13,
  chopPhase: row * 0.71,
}));

function crestRows(seconds: number): CrestRow[] {
  return ROW_LOOKS.map((look, row) => ({
    ...look,
    depth: (row / CREST_ROWS + seconds / ROLL_IN_SECONDS) % 1,
  }));
}

/**
 * One row of crests, scaled by how far out it is: a slow swell under it makes some crests big,
 * some small and some missing, and a chop gives each its own shape.
 */
function drawCrestRow(
  context: CanvasRenderingContext2D,
  sea: Sea,
  row: CrestRow,
  seconds: number,
  width: number,
) {
  const rowY = seaY(sea, row.depth);
  const scale = 0.15 + 0.85 * row.depth;
  const spacing = NEAR_CREST.spacing * scale * row.stretch;
  const height = NEAR_CREST.height * scale;
  const drift = NEAR_CREST.drift * scale * seconds;
  context.globalAlpha = Math.min(1, row.depth / 0.15, (1 - row.depth) / 0.2);
  context.beginPath();
  for (let column = 0; column * SEA_PITCH < width; column++) {
    const x = (column + 0.5) * SEA_PITCH;
    const turn = ((x - drift) * Math.PI * 2) / spacing + row.phase;
    const swell =
      Math.sin(turn) +
      0.6 * Math.sin(0.37 * turn + row.swellPhase) +
      0.25 * Math.sin(2.6 * turn + row.chopPhase);
    if (swell < CREST) continue;
    const lift = (height * (swell - CREST)) / (1.85 - CREST);
    const top = Math.round((rowY - lift) / SEA_PITCH);
    const rows = row.depth > 0.7 && lift > height * 0.5 ? 2 : 1;
    for (let below = 0; below < rows; below++) {
      addDot(
        context,
        x,
        (top + below + 0.5) * SEA_PITCH,
        SEA_PITCH * DOT_RADIUS,
      );
    }
  }
  context.fill();
  context.globalAlpha = 1;
}

interface ShipSprites {
  pitch: number;
  hull: HTMLCanvasElement;
  /** Its solid shape (hull, sails and flags), to clear the sea from behind it. */
  shape: HTMLCanvasElement;
}

function makeShipCanvas(pitch: number, ratio: number) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.ceil(VASA_HULL.columns * pitch * ratio);
  canvas.height = Math.ceil(VASA_HULL.rows * pitch * ratio);
  const context = canvas.getContext("2d");
  if (context === null) throw new Error("Expected a 2D canvas for the ship");
  context.scale(ratio, ratio);
  return { canvas, context };
}

function makeShipSprites(
  colour: string,
  pitch: number,
  ratio: number,
): ShipSprites {
  const { canvas: hull, context: hullContext } = makeShipCanvas(pitch, ratio);
  const { canvas: shape, context: shapeContext } = makeShipCanvas(pitch, ratio);
  hullContext.fillStyle = colour;
  hullContext.beginPath();
  for (const [x, y] of VASA_HULL.points) {
    addDot(
      hullContext,
      (x + 0.5) * pitch,
      (y + 0.5) * pitch,
      pitch * DOT_RADIUS,
    );
  }
  hullContext.fill();
  const spans = new Map<number, { from: number; to: number }>();
  for (const [x, y] of VASA_HULL.points) {
    if (y < HULL_FROM_ROW) continue;
    const span = spans.get(y);
    spans.set(y, {
      from: Math.min(x, span?.from ?? x),
      to: Math.max(x, span?.to ?? x),
    });
  }
  for (const [x, y] of [...VASA_SAILS.points, ...VASA_FLAGS.points]) {
    shapeContext.fillRect(
      (x - 0.5) * pitch,
      (y - 0.5) * pitch,
      pitch * 2,
      pitch * 2,
    );
  }
  for (const [y, { from, to }] of spans) {
    shapeContext.fillRect(
      from * pitch,
      y * pitch,
      (to - from + 1) * pitch,
      pitch,
    );
  }
  return { pitch, hull, shape };
}

/** Dots that sway with a wave running through them: across for the sails, up and down for flags. */
function drawMoving(
  context: CanvasRenderingContext2D,
  dots: BrailleDots,
  pitch: number,
  offset: (x: number, y: number) => readonly [number, number],
) {
  context.beginPath();
  for (const [x, y] of dots.points) {
    const [dx, dy] = offset(x, y);
    addDot(
      context,
      (x + 0.5 + dx) * pitch,
      (y + 0.5 + dy) * pitch,
      pitch * DOT_RADIUS,
    );
  }
  context.fill();
}

/** A sparkle: a cleared patch, then a cross of dots that reaches out and back as it plays. */
function drawGlint(
  context: CanvasRenderingContext2D,
  [x, y]: readonly [number, number],
  pitch: number,
  progress: number,
) {
  const reach = Math.round(GLINT_REACH * Math.sin(Math.PI * progress));
  if (reach === 0) return;
  const centreX = (x + 0.5) * pitch;
  const centreY = (y + 0.5) * pitch;
  context.globalCompositeOperation = "destination-out";
  context.beginPath();
  context.arc(centreX, centreY, (reach + 0.8) * pitch, 0, Math.PI * 2);
  context.fill();
  context.globalCompositeOperation = "source-over";
  context.beginPath();
  addDot(context, centreX, centreY, pitch * 0.4);
  for (let step = 1; step <= reach; step++) {
    for (const [dx, dy] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ] as const) {
      addDot(
        context,
        centreX + dx * step * pitch,
        centreY + dy * step * pitch,
        pitch * DOT_RADIUS,
      );
    }
    if (step < reach) {
      for (const [dx, dy] of [
        [1, 1],
        [-1, -1],
        [1, -1],
        [-1, 1],
      ] as const) {
        addDot(
          context,
          centreX + dx * step * pitch,
          centreY + dy * step * pitch,
          pitch * DOT_RADIUS,
        );
      }
    }
  }
  context.fill();
}

interface Glint {
  point: readonly [number, number];
  startsAt: number;
}

function nextGlint(after: number): Glint {
  const point = STERN_POINTS[Math.floor(Math.random() * STERN_POINTS.length)];
  if (point === undefined) throw new Error("Expected the stern to have dots");
  const wait =
    GLINT_EVERY.min + Math.random() * (GLINT_EVERY.max - GLINT_EVERY.min);
  return { point, startsAt: after + wait };
}

/** The ship's water line on screen: its top just below the tabs, bobbing. */
function shipWaterY(pitch: number, seconds: number): number {
  return (
    SHIP_TOP_PX +
    (WATERLINE_ROW + 0.5) * pitch +
    BOB.px * Math.sin((seconds * Math.PI * 2) / BOB.seconds)
  );
}

function drawShip(
  context: CanvasRenderingContext2D,
  sprites: ShipSprites,
  glint: Glint,
  seconds: number,
  width: number,
) {
  const { pitch } = sprites;
  const shipWidth = VASA_HULL.columns * pitch;
  const shipHeight = VASA_HULL.rows * pitch;
  const centreX =
    width * (width >= WIDE_PX ? SHIP_ACROSS.wide : SHIP_ACROSS.narrow);
  const waterY = shipWaterY(pitch, seconds);
  const roll =
    ROLL.degrees * Math.sin((seconds * Math.PI * 2) / ROLL.seconds + 1);

  context.save();
  context.translate(centreX, waterY);
  context.rotate((roll * Math.PI) / 180);
  context.translate(-shipWidth / 2, -(WATERLINE_ROW + 0.5) * pitch);
  context.beginPath();
  context.rect(
    -shipWidth,
    -shipHeight,
    shipWidth * 3,
    (WATERLINE_ROW + 0.5) * pitch + shipHeight,
  );
  context.clip();
  context.globalCompositeOperation = "destination-out";
  context.drawImage(sprites.shape, 0, 0, shipWidth, shipHeight);
  context.globalCompositeOperation = "source-over";
  context.drawImage(sprites.hull, 0, 0, shipWidth, shipHeight);
  drawMoving(context, VASA_SAILS, pitch, (x, y) => [
    RIPPLE.reach * Math.sin(y * 0.55 + x * 0.12 - seconds * RIPPLE.speed),
    0,
  ]);
  drawMoving(context, VASA_FLAGS, pitch, (x) => [
    0,
    FLUTTER.reach * Math.sin(x * 0.9 - seconds * FLUTTER.speed),
  ]);
  const progress = (seconds - glint.startsAt) / GLINT_SECONDS;
  if (progress > 0 && progress < 1)
    drawGlint(context, glint.point, pitch, progress);
  context.restore();
}

interface Flake {
  x: number;
  y: number;
  /** 0 far to 1 near: nearer ones are bigger, faster and stronger. */
  depth: number;
  swayPhase: number;
  pattern: readonly (readonly [number, number])[];
}

const FLAKE_PATTERNS = [
  [[0, 0]],
  [
    [0, 0],
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ],
  [
    [0, 0],
    [2, 0],
    [-2, 0],
    [0, 2],
    [0, -2],
    [1, 1],
    [-1, -1],
    [1, -1],
    [-1, 1],
  ],
] as const;

/** One flake for this many square px of screen. */
const FLAKE_AREA = 14000;

/** Its fall, in px a second, from the farthest to the nearest; it drifts right half as fast. */
const FALL = { far: 14, near: 44 };
const DRIFT = 0.5;

/** How far past the edges a flake goes before it comes back round, in px. */
const FLAKE_MARGIN = 12;

function makeFlakes(width: number, height: number): Flake[] {
  return Array.from(
    { length: Math.round((width * height) / FLAKE_AREA) },
    () => {
      const depth = Math.random();
      const pattern =
        FLAKE_PATTERNS[
          Math.min(
            FLAKE_PATTERNS.length - 1,
            Math.floor(depth * FLAKE_PATTERNS.length),
          )
        ] ?? FLAKE_PATTERNS[0];
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        depth,
        swayPhase: Math.random() * Math.PI * 2,
        pattern,
      };
    },
  );
}

function moveFlakes(
  flakes: Flake[],
  elapsed: number,
  width: number,
  height: number,
) {
  for (const flake of flakes) {
    const fall = FALL.far + flake.depth * (FALL.near - FALL.far);
    flake.y += fall * elapsed;
    flake.x += fall * DRIFT * elapsed;
    if (flake.y > height + FLAKE_MARGIN) flake.y -= height + FLAKE_MARGIN * 2;
    if (flake.x > width + FLAKE_MARGIN) flake.x -= width + FLAKE_MARGIN * 2;
  }
}

function drawSnow(
  context: CanvasRenderingContext2D,
  flakes: readonly Flake[],
  seconds: number,
) {
  for (const flake of flakes) {
    const spacing = 2 + flake.depth * 1.5;
    const sway =
      Math.sin(seconds * 0.8 + flake.swayPhase) * 6 * (0.3 + flake.depth);
    context.globalAlpha = 0.45 + 0.55 * flake.depth;
    context.beginPath();
    for (const [dx, dy] of flake.pattern) {
      addDot(
        context,
        flake.x + sway + dx * spacing,
        flake.y + dy * spacing,
        spacing * DOT_RADIUS,
      );
    }
    context.fill();
  }
  context.globalAlpha = 1;
}

function makeSwedenScene(): Scene {
  let width = 0;
  let height = 0;
  let sprites: ShipSprites | undefined;
  let flakes: Flake[] = [];
  let glint = nextGlint(0);

  return {
    resize(size) {
      ({ width, height } = size);
      const pitch = width >= WIDE_PX ? SHIP_PITCH.wide : SHIP_PITCH.narrow;
      sprites = makeShipSprites(size.colour, pitch, size.ratio);
      flakes = makeFlakes(width, height);
    },
    advance(elapsed, seconds) {
      moveFlakes(flakes, elapsed, width, height);
      if (seconds > glint.startsAt + GLINT_SECONDS) glint = nextGlint(seconds);
    },
    draw(context, seconds) {
      if (sprites === undefined) return;
      const sea = {
        horizon: Math.min(
          height * HORIZON,
          shipWaterY(sprites.pitch, 0) - SHIP_OUT_PX,
        ),
        end: height * SEA_END,
      };
      const shipDepth = seaDepth(sea, shipWaterY(sprites.pitch, seconds));
      const rows = crestRows(seconds);
      drawHorizon(context, sea, width);
      for (const row of rows) {
        if (row.depth < shipDepth)
          drawCrestRow(context, sea, row, seconds, width);
      }
      drawShip(context, sprites, glint, seconds, width);
      for (const row of rows) {
        if (row.depth >= shipDepth)
          drawCrestRow(context, sea, row, seconds, width);
      }
      drawSnow(context, flakes, seconds);
    },
  };
}

export interface SwedenSceneProps {
  isShown: boolean;
}

/** Snow drifting south-east over a sea rolling in from the horizon, the Vasa riding it under sail. */
export function SwedenScene({ isShown }: SwedenSceneProps) {
  return (
    <PlaceScene
      isShown={isShown}
      colour="var(--theme-place-sweden-default)"
      makeScene={makeSwedenScene}
    />
  );
}
