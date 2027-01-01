function minLengthAfterRemoval(s) {
  const stack = [];
  for (const c of s) {
    const pair = stack[stack.length - 1] + c;
    if (pair === 'AB' || pair === 'CD') stack.pop();
    else stack.push(c);
  }
  return stack.length;
}

module.exports = { minLengthAfterRemoval };
