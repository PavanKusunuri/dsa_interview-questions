function longestSpecialPath(edges, nums) {
  const adjacent = nums.map(() => []);
  for (const [u, v, w] of edges) {
    adjacent[u].push([v, w]);
    adjacent[v].push([u, w]);
  }
  let best = [0, 1];
  const distance = [];
  const seen = new Map();
  const stack = [[0, -1, 0, 0, 0, false]];
  while (stack.length) {
    let [node, parent, total, top, second, leaving] = stack.pop();
    const value = nums[node];
    if (leaving) {
      distance.pop();
      seen.get(value).pop();
      continue;
    }
    const depth = distance.length;
    if (!seen.has(value)) seen.set(value, []);
    const places = seen.get(value);
    if (places.length) {
      const bound = places[places.length - 1] + 1;
      if (bound > top) [top, second] = [bound, top];
      else if (bound > second) second = bound;
      if (places.length > 1) {
        top = Math.max(top, places[places.length - 2] + 1);
        second = Math.max(second, places[places.length - 2] + 1);
      }
    }
    distance.push(total);
    places.push(depth);
    const length = total - distance[second];
    const count = depth - second + 1;
    if (length > best[0] || (length === best[0] && count < best[1])) best = [length, count];
    stack.push([node, parent, total, top, second, true]);
    for (const [child, w] of adjacent[node]) {
      if (child !== parent) stack.push([child, node, total + w, top, second, false]);
    }
  }
  return best;
}

module.exports = { longestSpecialPath };
