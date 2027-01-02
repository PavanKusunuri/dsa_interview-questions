function lexSmallestNegatedPerm(n, target) {
  const spare = (n * (n + 1)) / 2 - target;
  if (spare < 0 || spare % 2 || spare > n * (n + 1)) return [];
  let need = spare / 2;
  const result = [];
  for (let x = n; x > 0; x--) {
    if (x <= need) {
      need -= x;
      result.push(-x);
    } else result.push(x);
  }
  return result.sort((a, b) => a - b);
}

module.exports = { lexSmallestNegatedPerm };
