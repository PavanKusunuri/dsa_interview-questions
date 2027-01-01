function executeInstructions(n, startPos, s) {
  const steps = { L: [0, -1], R: [0, 1], U: [-1, 0], D: [1, 0] };
  return [...s].map((_, i) => {
    let [r, c] = startPos;
    let done = 0;
    for (let j = i; j < s.length; j++) {
      r += steps[s[j]][0];
      c += steps[s[j]][1];
      if (r < 0 || r >= n || c < 0 || c >= n) break;
      done++;
    }
    return done;
  });
}

module.exports = { executeInstructions };
