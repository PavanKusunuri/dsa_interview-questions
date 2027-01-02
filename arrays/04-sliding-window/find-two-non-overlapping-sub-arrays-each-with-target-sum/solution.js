function minSumOfLengths(arr, target) {
  const shortest = new Array(arr.length + 1).fill(Infinity);
  let best = Infinity;
  let left = 0;
  let total = 0;
  arr.forEach((x, right) => {
    total += x;
    while (total > target) total -= arr[left++];
    let length = Infinity;
    if (total === target) {
      length = right - left + 1;
      best = Math.min(best, length + shortest[left]);
    }
    shortest[right + 1] = Math.min(shortest[right], length);
  });
  return best === Infinity ? -1 : best;
}

module.exports = { minSumOfLengths };
