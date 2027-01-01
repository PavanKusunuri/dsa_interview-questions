function lexSmallestAfterDeletion(s) {
  const count = {};
  for (const c of s) count[c] = (count[c] ?? 0) + 1;
  const stack = [];
  for (const c of s) {
    while (stack.length && stack[stack.length - 1] > c && count[stack[stack.length - 1]] > 1) {
      count[stack.pop()]--;
    }
    stack.push(c);
  }
  while (count[stack[stack.length - 1]] > 1) count[stack.pop()]--;
  return stack.join('');
}

module.exports = { lexSmallestAfterDeletion };
