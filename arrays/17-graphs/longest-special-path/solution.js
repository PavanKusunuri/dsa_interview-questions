function longestSpecialPath(edges, nums) {
  const adjacent = nums.map(() => []);
  for (const [u, v, w] of edges) {
    adjacent[u].push([v, w]);
    adjacent[v].push([u, w]);
  }
  let best = [0, 1];
  const distance = [];
  const last = new Map();
  const stack = [[0, -1, 0, 0, false, undefined]];
  while (stack.length) {
    const [node, parent, total, start, leaving, saved] = stack.pop();
    const value = nums[node];
    if (leaving) {
      distance.pop();
      if (saved === undefined) last.delete(value);
      else last.set(value, saved);
      continue;
    }
    const previous = last.get(value);
    const depth = distance.length;
    const top = previous === undefined ? start : Math.max(start, previous + 1);
    distance.push(total);
    last.set(value, depth);
    const length = total - distance[top];
    const count = depth - top + 1;
    if (length > best[0] || (length === best[0] && count < best[1])) best = [length, count];
    stack.push([node, parent, total, top, true, previous]);
    for (const [child, w] of adjacent[node]) {
      if (child !== parent) stack.push([child, node, total + w, top, false, undefined]);
    }
  }
  return best;
}

module.exports = { longestSpecialPath };
