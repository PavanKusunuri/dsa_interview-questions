function minDifference(nums, queries) {
  const counts = [new Array(101).fill(0)];
  for (const x of nums) {
    const row = counts[counts.length - 1].slice();
    row[x]++;
    counts.push(row);
  }
  return queries.map(([l, r]) => {
    let previous = 0;
    let best = Infinity;
    for (let v = 1; v <= 100; v++) {
      if (counts[r + 1][v] === counts[l][v]) continue;
      if (previous) best = Math.min(best, v - previous);
      previous = v;
    }
    return best === Infinity ? -1 : best;
  });
}

module.exports = { minDifference };
