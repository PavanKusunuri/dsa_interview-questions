function removeAdjacentDuplicates(s) {
  const stack = [];
  for (const c of s) {
    if (stack[stack.length - 1] === c) stack.pop();
    else stack.push(c);
  }
  return stack.join('');
}

module.exports = { removeAdjacentDuplicates };
