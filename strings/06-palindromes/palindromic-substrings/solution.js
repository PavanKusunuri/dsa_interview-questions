function countSubstrings(s) {
  let total = 0;
  for (let center = 0; center < 2 * s.length - 1; center++) {
    let left = Math.floor(center / 2);
    let right = Math.ceil(center / 2);
    while (left >= 0 && right < s.length && s[left] === s[right]) {
      total++;
      left--;
      right++;
    }
  }
  return total;
}

module.exports = { countSubstrings };
