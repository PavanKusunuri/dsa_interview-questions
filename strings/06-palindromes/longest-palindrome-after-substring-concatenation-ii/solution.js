function longestPalindromeConcat(s, t) {
  const starting = (w) => {
    const best = new Array(w.length + 1).fill(0);
    for (let centre = 0; centre < 2 * w.length - 1; centre++) {
      let i = centre >> 1;
      let j = (centre + 1) >> 1;
      for (; i >= 0 && j < w.length && w[i] === w[j]; i--, j++) best[i] = Math.max(best[i], j - i + 1);
    }
    return best;
  };
  const r = [...t].reverse().join('');
  const a = starting(s);
  const b = starting(r);
  let answer = Math.max(...a, ...b);
  let previous = new Array(r.length + 1).fill(0);
  for (let i = 0; i < s.length; i++) {
    const current = new Array(r.length + 1).fill(0);
    for (let j = 0; j < r.length; j++) {
      if (s[i] !== r[j]) continue;
      current[j + 1] = previous[j] + 1;
      answer = Math.max(answer, 2 * current[j + 1] + Math.max(a[i + 1], b[j + 1]));
    }
    previous = current;
  }
  return answer;
}

module.exports = { longestPalindromeConcat };
