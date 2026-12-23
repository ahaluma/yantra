// What the ramp does, without any drawing. The load weighs as much as 12 full water bottles and has
// to go up 1 metre. It stands on wheels, so friction is left out. Then a board of L metres needs
// 12 / L bottles of strength. 12 divides by 1, 2, 3 and 4, so a child can count whole bottles.
const SIM = {
  LOAD: 12, // bottles
  SPEED: 0.5, // metres in a second, the same for every board, so that times can be compared
  /** Strength in bottles. Board 1 means: no board, straight up. */
  bottles: (board) => SIM.LOAD / board,
  seconds: (board) => board / SIM.SPEED,
  /** How much floor the board covers, in metres. */
  floor: (board) => Math.sqrt(board * board - 1),
  /** can: the strength the child has, in bottles. space: free floor in metres. */
  outcome(board, { can = Infinity, space = Infinity } = {}) {
    if (SIM.floor(board) > space) return 'fit';
    return SIM.bottles(board) > can ? 'heavy' : 'works';
  },
};
