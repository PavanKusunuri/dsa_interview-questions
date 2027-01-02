function findLengthOfShortestSubarray(arr) {
  const n = arr.length;
  let right = n - 1;
  while (right && arr[right - 1] <= arr[right]) right--;
  let best = right;
  for (let left = 0; left < right && (!left || arr[left - 1] <= arr[left]); left++) {
    while (right < n && arr[right] < arr[left]) right++;
    best = Math.min(best, right - left - 1);
  }
  return best;
}

module.exports = { findLengthOfShortestSubarray };
