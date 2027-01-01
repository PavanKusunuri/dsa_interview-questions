function maxOccurringChar(s) {
  const count = {};
  for (const c of s) count[c] = (count[c] ?? 0) + 1;
  return Object.keys(count).reduce((best, c) =>
    count[c] > count[best] || (count[c] === count[best] && c < best) ? c : best
  );
}

module.exports = { maxOccurringChar };
