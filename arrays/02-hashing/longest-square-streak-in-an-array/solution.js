function longestSquareStreak(nums) {
  const have = new Set(nums);
  let best = 1;
  for (let x of have) {
    let length = 1;
    for (; have.has(x * x); x *= x) length++;
    best = Math.max(best, length);
  }
  return best > 1 ? best : -1;
}

module.exports = { longestSquareStreak };
