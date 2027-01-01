function shiftingLettersIi(s, shifts) {
  const diff = new Array(s.length + 1).fill(0);
  for (const [start, end, direction] of shifts) {
    const step = direction ? 1 : -1;
    diff[start] += step;
    diff[end + 1] -= step;
  }
  let total = 0;
  return [...s]
    .map((c, i) => {
      total += diff[i];
      const code = (((c.charCodeAt(0) - 97 + total) % 26) + 26) % 26;
      return String.fromCharCode(97 + code);
    })
    .join('');
}

module.exports = { shiftingLettersIi };
