function largestValsFromLabels(values, labels, numWanted, useLimit) {
  const used = new Map();
  let total = 0;
  const order = values.map((v, i) => [v, labels[i]]).sort((a, b) => b[0] - a[0]);
  for (const [value, label] of order) {
    if (!numWanted || (used.get(label) ?? 0) >= useLimit) continue;
    used.set(label, (used.get(label) ?? 0) + 1);
    numWanted--;
    total += value;
  }
  return total;
}

module.exports = { largestValsFromLabels };
