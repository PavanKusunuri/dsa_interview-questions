function getResults(nums, queries) {
  const n = nums.length;
  const left = new Int32Array(n + 1);
  const right = new Int32Array(n + 1);
  const size = new Int32Array(n + 1);
  const value = [0, ...nums];
  const total = new Array(n + 1).fill(0);
  const flipped = new Uint8Array(n + 1);
  const pull = (t) => {
    size[t] = 1 + size[left[t]] + size[right[t]];
    total[t] = value[t] ^ total[left[t]] ^ total[right[t]];
  };
  const push = (t) => {
    if (!flipped[t]) return;
    [left[t], right[t]] = [right[t], left[t]];
    flipped[left[t]] ^= 1;
    flipped[right[t]] ^= 1;
    flipped[t] = 0;
  };
  const build = (low, high) => {
    if (low > high) return 0;
    const mid = (low + high) >> 1;
    left[mid] = build(low, mid - 1);
    right[mid] = build(mid + 1, high);
    pull(mid);
    return mid;
  };
  const split = (t, count) => {
    if (!t) return [0, 0];
    push(t);
    if (size[left[t]] >= count) {
      const [first, rest] = split(left[t], count);
      left[t] = rest;
      pull(t);
      return [first, t];
    }
    const [first, rest] = split(right[t], count - size[left[t]] - 1);
    right[t] = first;
    pull(t);
    return [t, rest];
  };
  const merge = (a, b) => {
    if (!a || !b) return a || b;
    if (Math.random() * (size[a] + size[b]) < size[a]) {
      push(a);
      right[a] = merge(right[a], b);
      pull(a);
      return a;
    }
    push(b);
    left[b] = merge(a, left[b]);
    pull(b);
    return b;
  };
  let root = build(1, n);
  const answers = [];
  for (const [kind, x, y] of queries) {
    const high = kind === 1 ? x : y;
    const [before, rest] = split(root, x);
    const [middle, after] = split(rest, high - x + 1);
    if (kind === 1) value[middle] = total[middle] = y;
    else if (kind === 2) answers.push(total[middle]);
    else flipped[middle] ^= 1;
    root = merge(merge(before, middle), after);
  }
  return answers;
}

module.exports = { getResults };
