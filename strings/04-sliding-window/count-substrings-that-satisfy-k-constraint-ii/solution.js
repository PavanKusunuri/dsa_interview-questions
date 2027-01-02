function countKConstraintSubstrings(s, k, queries) {
  const count = [0, 0];
  const start = [];
  const prefix = [0];
  for (let right = 0, left = 0; right < s.length; right++) {
    count[Number(s[right])]++;
    while (count[0] > k && count[1] > k) count[Number(s[left++])]--;
    start.push(left);
    prefix.push(prefix[right] + right - left + 1);
  }
  return queries.map(([l, r]) => {
    let low = l;
    let high = r + 1;
    while (low < high) {
      const mid = (low + high) >> 1;
      if (start[mid] <= l) low = mid + 1;
      else high = mid;
    }
    const short = low - l;
    return (short * (short + 1)) / 2 + prefix[r + 1] - prefix[low];
  });
}

module.exports = { countKConstraintSubstrings };
