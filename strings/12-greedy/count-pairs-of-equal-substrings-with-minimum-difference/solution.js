function countQuadruples(firstString, secondString) {
  const seen = new Set();
  let best = Infinity;
  let count = 0;
  for (let i = 0; i < firstString.length; i++) {
    const c = firstString[i];
    const last = secondString.lastIndexOf(c);
    if (seen.has(c) || last < 0) continue;
    seen.add(c);
    const difference = i - last;
    if (difference < best) {
      best = difference;
      count = 1;
    } else if (difference === best) count++;
  }
  return count;
}

module.exports = { countQuadruples };
