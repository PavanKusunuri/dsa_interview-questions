function removeStars(s) {
  const stack = [];
  for (const c of s) {
    if (c === '*') stack.pop();
    else stack.push(c);
  }
  return stack.join('');
}

module.exports = { removeStars };
