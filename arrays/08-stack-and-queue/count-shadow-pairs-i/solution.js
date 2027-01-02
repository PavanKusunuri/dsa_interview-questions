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
function shadowPairs(nums) {
  const stack = [];
  let total = 0;
  for (const x of nums) {
    while (stack.length && stack[stack.length - 1] > x) stack.pop();
    total += lowerBound(stack, x);
    stack.push(x);
  }
  return total;
}

module.exports = { shadowPairs };
