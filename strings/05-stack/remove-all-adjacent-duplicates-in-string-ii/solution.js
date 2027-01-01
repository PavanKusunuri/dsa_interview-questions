function removeDuplicatesK(s, k) {
  const stack = [];
  for (const c of s) {
    const top = stack[stack.length - 1];
    if (top && top[0] === c) {
      if (++top[1] === k) stack.pop();
    } else stack.push([c, 1]);
  }
  return stack.map(([c, n]) => c.repeat(n)).join('');
}

module.exports = { removeDuplicatesK };
