function numberOfLctSubsequences(s) {
  const totalT = s.split('T').length - 1;
  let l = 0;
  let c = 0;
  let lc = 0;
  let ct = 0;
  let lct = 0;
  let seenT = 0;
  let gap = 0;
  for (const ch of s) {
    gap = Math.max(gap, l * (totalT - seenT));
    if (ch === 'L') l++;
    else if (ch === 'C') {
      c++;
      lc += l;
    } else if (ch === 'T') {
      lct += lc;
      ct += c;
      seenT++;
    }
  }
  gap = Math.max(gap, l * (totalT - seenT));
  return lct + Math.max(ct, lc, gap);
}

module.exports = { numberOfLctSubsequences };
