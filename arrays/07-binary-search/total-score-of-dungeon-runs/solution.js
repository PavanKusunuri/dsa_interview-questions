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
function totalScore(hp, damage, requirement) {
  const prefix = [0];
  let total = 0;
  damage.forEach((d, i) => {
    prefix.push(prefix[i] + d);
    total += i + 1 - Math.min(i + 1, lowerBound(prefix, prefix[i + 1] + requirement[i] - hp));
  });
  return total;
}

module.exports = { totalScore };
