function countKConstraintSubstrings(s, k) {
  const count = [0, 0];
  let left = 0;
  let total = 0;
  for (let right = 0; right < s.length; right++) {
    count[Number(s[right])]++;
    while (count[0] > k && count[1] > k) count[Number(s[left++])]--;
    total += right - left + 1;
  }
  return total;
}

module.exports = { countKConstraintSubstrings };
