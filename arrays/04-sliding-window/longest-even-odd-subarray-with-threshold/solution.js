function longestAlternatingSubarray(nums, threshold) {
  let best = 0;
  let length = 0;
  let previous = 0;
  for (const x of nums) {
    if (x > threshold) length = 0;
    else if (length && x % 2 !== previous % 2) length++;
    else length = 1 - (x % 2);
    previous = x;
    best = Math.max(best, length);
  }
  return best;
}

module.exports = { longestAlternatingSubarray };
