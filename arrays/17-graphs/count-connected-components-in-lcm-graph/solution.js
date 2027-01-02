const gcd = (a, b) => (b ? gcd(b, a % b) : a);
function countComponents(nums, threshold) {
  const parent = new Map(nums.filter((x) => x <= threshold).map((x) => [x, x]));
  const find = (x) => {
    while (parent.get(x) !== x) {
      parent.set(x, parent.get(parent.get(x)));
      x = parent.get(x);
    }
    return x;
  };
  let merged = 0;
  for (let d = 1; d <= threshold; d++) {
    let first = 0;
    for (let m = d; m <= threshold; m += d) {
      if (!parent.has(m)) continue;
      if (!first) first = m;
      else if ((first / gcd(first, m)) * m <= threshold) {
        const a = find(first);
        const b = find(m);
        if (a !== b) {
          parent.set(b, a);
          merged++;
        }
      }
    }
  }
  return nums.length - merged;
}

module.exports = { countComponents };
