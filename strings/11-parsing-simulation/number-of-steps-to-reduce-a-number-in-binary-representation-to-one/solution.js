function numSteps(s) {
  let steps = 0;
  let carry = 0;
  for (let i = s.length - 1; i > 0; i--) {
    if (Number(s[i]) + carry === 1) {
      steps += 2;
      carry = 1;
    } else steps++;
  }
  return steps + carry;
}

module.exports = { numSteps };
