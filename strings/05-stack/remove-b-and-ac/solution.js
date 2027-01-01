function removeBAndAc(s) {
  const stack = [];
  for (const c of s) {
    if (c === 'b') continue;
    if (c === 'c' && stack[stack.length - 1] === 'a') stack.pop();
    else stack.push(c);
  }
  return stack.join('');
}

module.exports = { removeBAndAc };
