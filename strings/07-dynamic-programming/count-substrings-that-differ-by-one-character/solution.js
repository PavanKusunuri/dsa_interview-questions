function countSubstringsOneDiff(s, t) {
  let total = 0;
  for (let shift = 1 - s.length; shift < t.length; shift++) {
    let i = Math.max(0, -shift);
    let j = Math.max(0, shift);
    let same = 0;
    let starts = 0;
    for (; i < s.length && j < t.length; i++, j++) {
      same++;
      if (s[i] !== t[j]) {
        starts = same;
        same = 0;
      }
      total += starts;
    }
  }
  return total;
}

module.exports = { countSubstringsOneDiff };
