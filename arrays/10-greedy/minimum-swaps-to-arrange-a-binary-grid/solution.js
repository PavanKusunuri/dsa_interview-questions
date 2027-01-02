function minSwaps(grid) {
  const n = grid.length;
  const zeros = grid.map((row) => {
    let count = 0;
    while (count < n && !row[n - 1 - count]) count++;
    return count;
  });
  let swaps = 0;
  for (let i = 0; i < n; i++) {
    let j = i;
    while (j < n && zeros[j] < n - 1 - i) j++;
    if (j === n) return -1;
    swaps += j - i;
    zeros.splice(i, 0, ...zeros.splice(j, 1));
  }
  return swaps;
}

module.exports = { minSwaps };
