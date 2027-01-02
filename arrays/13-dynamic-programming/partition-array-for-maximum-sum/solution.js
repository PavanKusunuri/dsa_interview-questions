function maxSumAfterPartitioning(arr, k) {
  const best = new Array(arr.length + 1).fill(0);
  for (let i = 1; i <= arr.length; i++) {
    let top = 0;
    for (let size = 1; size <= Math.min(k, i); size++) {
      top = Math.max(top, arr[i - size]);
      best[i] = Math.max(best[i], best[i - size] + top * size);
    }
  }
  return best[arr.length];
}

module.exports = { maxSumAfterPartitioning };
