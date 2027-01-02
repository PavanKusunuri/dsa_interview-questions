// first index whose value is >= x
const lowerBound = (a, x) => {
  let low = 0;
  let high = a.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (a[mid] < x) low = mid + 1;
    else high = mid;
  }
  return low;
};
function minOperations(target, arr) {
  const position = new Map(target.map((v, i) => [v, i]));
  const tails = [];
  for (const v of arr) {
    if (position.has(v)) tails[lowerBound(tails, position.get(v))] = position.get(v);
  }
  return target.length - tails.length;
}

module.exports = { minOperations };
