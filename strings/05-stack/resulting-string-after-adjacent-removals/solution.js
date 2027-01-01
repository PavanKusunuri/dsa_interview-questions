function resultingString(s) {
  const stack = [];
  for (const c of s) {
    const gap = stack.length ? Math.abs(stack[stack.length - 1].charCodeAt(0) - c.charCodeAt(0)) : 0;
    if (gap === 1 || gap === 25) stack.pop();
    else stack.push(c);
  }
  return stack.join('');
}

module.exports = { resultingString };
