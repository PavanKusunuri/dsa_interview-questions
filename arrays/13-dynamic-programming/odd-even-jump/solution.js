function oddEvenJumps(arr) {
  const n = arr.length;
  const targets = (compare) => {
    const result = new Array(n).fill(-1);
    const stack = [];
    for (const i of arr.map((_, k) => k).sort(compare)) {
      while (stack.length && stack[stack.length - 1] < i) result[stack.pop()] = i;
      stack.push(i);
    }
    return result;
  };
  const higher = targets((a, b) => arr[a] - arr[b] || a - b);
  const lower = targets((a, b) => arr[b] - arr[a] || a - b);
  const odd = new Array(n).fill(false);
  const even = new Array(n).fill(false);
  odd[n - 1] = even[n - 1] = true;
  for (let i = n - 2; i >= 0; i--) {
    if (higher[i] >= 0) odd[i] = even[higher[i]];
    if (lower[i] >= 0) even[i] = odd[lower[i]];
  }
  return odd.filter(Boolean).length;
}

module.exports = { oddEvenJumps };
