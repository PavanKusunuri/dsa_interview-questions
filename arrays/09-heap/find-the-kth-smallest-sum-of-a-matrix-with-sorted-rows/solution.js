function kthSmallest(mat, k) {
  let sums = [0];
  for (const row of mat) {
    sums = sums
      .flatMap((s) => row.map((v) => s + v))
      .sort((a, b) => a - b)
      .slice(0, k);
  }
  return sums[k - 1];
}

module.exports = { kthSmallest };
