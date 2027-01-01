function checkStrings(s1, s2) {
  const count = new Array(52).fill(0);
  for (let i = 0; i < s1.length; i++) {
    count[(i % 2) * 26 + s1.charCodeAt(i) - 97]++;
    count[(i % 2) * 26 + s2.charCodeAt(i) - 97]--;
  }
  return count.every((v) => v === 0);
}

module.exports = { checkStrings };
