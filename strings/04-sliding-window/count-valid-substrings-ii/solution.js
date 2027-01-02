function countValidSubstrings(s) {
  let a = -1;
  let ab = -1;
  let abc = -1;
  let total = 0;
  for (let j = 0; j < s.length; j++) {
    if (s[j] === 'a') a = j;
    else if (s[j] === 'b') ab = a;
    else abc = ab;
    total += j - abc;
  }
  return total;
}

module.exports = { countValidSubstrings };
