function threeSumMulti(arr, target) {
  const singles = new Array(101).fill(0);
  const pairs = new Array(201).fill(0);
  let total = 0;
  for (const x of arr) {
    total = (total + (pairs[target - x] ?? 0)) % 1000000007;
    for (let value = 0; value <= 100; value++) pairs[value + x] += singles[value];
    singles[x]++;
  }
  return total;
}

module.exports = { threeSumMulti };
