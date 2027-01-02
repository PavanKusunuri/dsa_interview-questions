const gcd = (a, b) => (b ? gcd(b, a % b) : a);
function makeSubKSumEqual(arr, k) {
  const step = gcd(arr.length, k);
  let total = 0;
  for (let start = 0; start < step; start++) {
    const group = [];
    for (let i = start; i < arr.length; i += step) group.push(arr[i]);
    group.sort((a, b) => a - b);
    const median = group[group.length >> 1];
    for (const x of group) total += Math.abs(x - median);
  }
  return total;
}

module.exports = { makeSubKSumEqual };
