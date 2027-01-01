function numOfPairs(nums, target) {
  const count = new Map();
  for (const x of nums) count.set(x, (count.get(x) ?? 0) + 1);
  let total = 0;
  for (let k = 1; k < target.length; k++) {
    const head = target.slice(0, k);
    const tail = target.slice(k);
    const a = count.get(head) ?? 0;
    const b = count.get(tail) ?? 0;
    total += a * (b - (head === tail ? 1 : 0));
  }
  return total;
}

module.exports = { numOfPairs };
