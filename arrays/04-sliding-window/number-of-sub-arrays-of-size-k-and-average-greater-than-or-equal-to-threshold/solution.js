function numOfSubarrays(arr, k, threshold) {
  let total = 0;
  let count = 0;
  arr.forEach((x, i) => {
    total += x - (i >= k ? arr[i - k] : 0);
    if (i >= k - 1 && total >= k * threshold) count++;
  });
  return count;
}

module.exports = { numOfSubarrays };
