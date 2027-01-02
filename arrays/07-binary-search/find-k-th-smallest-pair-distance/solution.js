function smallestDistancePair(nums, k) {
  const s = [...nums].sort((a, b) => a - b);
  let low = 0;
  let high = s[s.length - 1] - s[0];
  while (low < high) {
    const mid = (low + high) >> 1;
    let count = 0;
    let left = 0;
    for (let right = 0; right < s.length; right++) {
      while (s[right] - s[left] > mid) left++;
      count += right - left;
    }
    if (count >= k) high = mid;
    else low = mid + 1;
  }
  return low;
}

module.exports = { smallestDistancePair };
