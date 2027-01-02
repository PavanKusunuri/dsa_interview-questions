function smallestMissingValueSubtree(parents, nums) {
  const result = new Array(parents.length).fill(1);
  let node = nums.indexOf(1);
  if (node < 0) return result;
  const children = parents.map(() => []);
  for (let i = 1; i < parents.length; i++) children[parents[i]].push(i);
  const present = new Set();
  const visited = new Array(parents.length).fill(false);
  let missing = 1;
  for (; node !== -1; node = parents[node]) {
    const stack = [node];
    while (stack.length) {
      const v = stack.pop();
      if (visited[v]) continue;
      visited[v] = true;
      present.add(nums[v]);
      for (const child of children[v]) stack.push(child);
    }
    while (present.has(missing)) missing++;
    result[node] = missing;
  }
  return result;
}

module.exports = { smallestMissingValueSubtree };
