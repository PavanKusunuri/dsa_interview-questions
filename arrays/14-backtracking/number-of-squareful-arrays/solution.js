function numSquarefulPerms(nums) {
  const count = new Map();
  for (const x of nums) count.set(x, (count.get(x) ?? 0) + 1);
  const square = (v) => Math.round(Math.sqrt(v)) ** 2 === v;
  const fits = new Map([...count.keys()].map((a) => [a, [...count.keys()].filter((b) => square(a + b))]));
  const extend = (value, left) => {
    count.set(value, count.get(value) - 1);
    let total = left === 1 ? 1 : 0;
    if (left > 1) for (const b of fits.get(value)) if (count.get(b)) total += extend(b, left - 1);
    count.set(value, count.get(value) + 1);
    return total;
  };
  return [...count.keys()].reduce((total, value) => total + extend(value, nums.length), 0);
}

module.exports = { numSquarefulPerms };
