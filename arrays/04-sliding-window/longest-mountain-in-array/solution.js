function longestMountain(arr) {
  let best = 0;
  let up = 0;
  let down = 0;
  for (let i = 1; i < arr.length; i++) {
    const [a, b] = [arr[i - 1], arr[i]];
    if ((down && b > a) || a === b) up = down = 0;
    if (b > a) up++;
    if (b < a) down++;
    if (up && down) best = Math.max(best, up + down + 1);
  }
  return best;
}

module.exports = { longestMountain };
