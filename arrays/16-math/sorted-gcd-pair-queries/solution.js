// first index whose value is > x
const upperBound = (a, x) => {
  let low = 0;
  let high = a.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (a[mid] <= x) low = mid + 1;
    else high = mid;
  }
  return low;
};
function gcdValues(nums, queries) {
  const top = nums.reduce((a, b) => Math.max(a, b));
  const count = new Array(top + 1).fill(0);
  for (const x of nums) count[x]++;
  const exact = new Array(top + 1).fill(0);
  for (let g = top; g > 0; g--) {
    let multiples = 0;
    let larger = 0;
    for (let x = g; x <= top; x += g) {
      multiples += count[x];
      larger += exact[x];
    }
    exact[g] = (multiples * (multiples - 1)) / 2 - larger;
  }
  for (let g = 1; g <= top; g++) exact[g] += exact[g - 1];
  return queries.map((q) => upperBound(exact, q));
}

module.exports = { gcdValues };
