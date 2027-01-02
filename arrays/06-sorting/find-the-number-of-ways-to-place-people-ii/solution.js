function numberOfPairs(points) {
  const ordered = [...points].sort((a, b) => a[0] - b[0] || b[1] - a[1]);
  let total = 0;
  for (let i = 0; i < ordered.length; i++) {
    const top = ordered[i][1];
    let best = -Infinity;
    for (let j = i + 1; j < ordered.length && best < top; j++) {
      const y = ordered[j][1];
      if (y <= top && y > best) {
        total++;
        best = y;
      }
    }
  }
  return total;
}

module.exports = { numberOfPairs };
