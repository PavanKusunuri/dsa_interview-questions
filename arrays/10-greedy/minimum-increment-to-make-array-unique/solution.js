function minIncrementForUnique(nums) {
  let moves = 0;
  let free = 0;
  for (const x of [...nums].sort((a, b) => a - b)) {
    free = Math.max(free, x);
    moves += free - x;
    free++;
  }
  return moves;
}

module.exports = { minIncrementForUnique };
