function minimumOperations(nums, start, goal) {
  const seen = new Array(1001).fill(false);
  seen[start] = true;
  let frontier = [start];
  for (let steps = 1; frontier.length; steps++) {
    const following = [];
    for (const x of frontier) {
      for (const v of nums) {
        for (const value of [x + v, x - v, x ^ v]) {
          if (value === goal) return steps;
          if (value >= 0 && value <= 1000 && !seen[value]) {
            seen[value] = true;
            following.push(value);
          }
        }
      }
    }
    frontier = following;
  }
  return -1;
}

module.exports = { minimumOperations };
