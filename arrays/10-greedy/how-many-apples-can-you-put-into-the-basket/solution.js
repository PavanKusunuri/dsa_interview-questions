function maxNumberOfApples(weight) {
  let total = 0;
  let count = 0;
  for (const w of [...weight].sort((a, b) => a - b)) {
    total += w;
    if (total > 5000) break;
    count++;
  }
  return count;
}

module.exports = { maxNumberOfApples };
