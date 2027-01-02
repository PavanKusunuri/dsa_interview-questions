function canReach(arr, start) {
  const stack = [start];
  const seen = new Set();
  while (stack.length) {
    const i = stack.pop();
    if (i < 0 || i >= arr.length || seen.has(i)) continue;
    if (arr[i] === 0) return true;
    seen.add(i);
    stack.push(i + arr[i], i - arr[i]);
  }
  return false;
}

module.exports = { canReach };
