function distinctEchoSubstrings(text) {
  const n = text.length;
  const found = new Set();
  for (let half = 1; half * 2 <= n; half++) {
    let run = 0;
    for (let i = 0; i + half < n; i++) {
      run = text[i] === text[i + half] ? run + 1 : 0;
      if (run >= half) found.add(text.slice(i - half + 1, i + half + 1));
    }
  }
  return found.size;
}

module.exports = { distinctEchoSubstrings };
