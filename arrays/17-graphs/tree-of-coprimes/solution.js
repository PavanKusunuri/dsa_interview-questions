const gcd = (a, b) => (b ? gcd(b, a % b) : a);
function getCoprimes(nums, edges) {
  const near = nums.map(() => []);
  for (const [a, b] of edges) {
    near[a].push(b);
    near[b].push(a);
  }
  const coprime = Array.from({ length: 51 }, (_, u) =>
    Array.from({ length: 50 }, (_, i) => i + 1).filter((v) => gcd(u, v) === 1)
  );
  const stacks = Array.from({ length: 51 }, () => []); // [depth, node] on the current path
  const result = new Array(nums.length).fill(-1);
  const walk = [[0, -1, 0, false]];
  while (walk.length) {
    const [node, parent, depth, leaving] = walk.pop();
    if (leaving) {
      stacks[nums[node]].pop();
      continue;
    }
    let deepest = -1;
    for (const v of coprime[nums[node]]) {
      const top = stacks[v][stacks[v].length - 1];
      if (top && top[0] > deepest) {
        deepest = top[0];
        result[node] = top[1];
      }
    }
    stacks[nums[node]].push([depth, node]);
    walk.push([node, parent, depth, true]);
    for (const child of near[node]) if (child !== parent) walk.push([child, node, depth + 1, false]);
  }
  return result;
}

module.exports = { getCoprimes };
