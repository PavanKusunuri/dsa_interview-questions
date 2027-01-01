function findDfsPalindromes(parent, s) {
  const n = parent.length;
  const children = Array.from({ length: n }, () => []);
  for (let i = 1; i < n; i++) children[parent[i]].push(i);
  const start = new Array(n);
  const end = new Array(n);
  const out = [];
  const stack = [[0, false]];
  while (stack.length) {
    const [node, done] = stack.pop();
    if (done) {
      out.push(s[node]);
      end[node] = out.length;
    } else {
      start[node] = out.length;
      stack.push([node, true]);
      for (let i = children[node].length - 1; i >= 0; i--) stack.push([children[node][i], false]);
    }
  }
  const text = `#${out.join('#')}#`;
  const radius = new Int32Array(text.length);
  for (let i = 0, centre = 0, right = 0; i < text.length; i++) {
    let r = i < right ? Math.min(radius[2 * centre - i], right - i) : 0;
    while (i - r - 1 >= 0 && i + r + 1 < text.length && text[i - r - 1] === text[i + r + 1]) r++;
    radius[i] = r;
    if (i + r > right) {
      centre = i;
      right = i + r;
    }
  }
  return start.map((from, x) => radius[from + end[x]] >= end[x] - from);
}

module.exports = { findDfsPalindromes };
