function maxFrequencyScore(nums, k) {
  const s = [...nums].sort((a, b) => a - b);
  const prefix = [0];
  for (const x of s) prefix.push(prefix[prefix.length - 1] + x);
  const cost = (left, right) => {
    const mid = (left + right) >> 1;
    const below = s[mid] * (mid - left) - (prefix[mid] - prefix[left]);
    return below + prefix[right + 1] - prefix[mid + 1] - s[mid] * (right - mid);
  };
  let left = 0;
  let best = 0;
  for (let right = 0; right < s.length; right++) {
    while (cost(left, right) > k) left++;
    best = Math.max(best, right - left + 1);
  }
  return best;
}

module.exports = { maxFrequencyScore };
