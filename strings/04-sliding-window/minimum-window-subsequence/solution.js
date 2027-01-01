function minWindowSubsequence(s1, s2) {
  let best = '';
  let i = 0;
  while (i < s1.length) {
    let j = 0;
    for (; i < s1.length; i++) {
      if (s1[i] === s2[j] && ++j === s2.length) break;
    }
    if (j < s2.length) break;
    const end = i;
    j--;
    while (j >= 0) {
      if (s1[i--] === s2[j]) j--;
    }
    const start = i + 1;
    if (!best || end - start + 1 < best.length) best = s1.slice(start, end + 1);
    i = start + 1;
  }
  return best;
}

module.exports = { minWindowSubsequence };
