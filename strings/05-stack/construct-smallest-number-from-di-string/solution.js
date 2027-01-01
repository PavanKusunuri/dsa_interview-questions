function smallestNumber(pattern) {
  let result = '';
  const stack = [];
  for (let i = 0; i <= pattern.length; i++) {
    stack.push(i + 1);
    if (i === pattern.length || pattern[i] === 'I') {
      while (stack.length) result += stack.pop();
    }
  }
  return result;
}

module.exports = { smallestNumber };
