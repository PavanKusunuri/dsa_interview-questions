function countValidSubstrings(s) {
  let latest = -1;
  let total = 0;
  for (let j = 0; j < s.length; j++) {
    if (s[j] === 'c' && s[j - 1] === 'b' && s[j - 2] === 'a') latest = j - 2;
    total += j - latest;
  }
  return total;
}

module.exports = { countValidSubstrings };
