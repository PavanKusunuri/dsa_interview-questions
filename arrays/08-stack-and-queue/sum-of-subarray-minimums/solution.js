function sumSubarrayMins(arr) {
  const stack = [];
  let total = 0;
  for (let i = 0; i <= arr.length; i++) {
    const x = i === arr.length ? 0 : arr[i];
    while (stack.length && arr[stack[stack.length - 1]] >= x) {
      const j = stack.pop();
      const left = stack.length ? stack[stack.length - 1] : -1;
      total = (total + arr[j] * (j - left) * (i - j)) % 1000000007;
    }
    stack.push(i);
  }
  return total;
}

module.exports = { sumSubarrayMins };
