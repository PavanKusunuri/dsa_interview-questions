function calculateScore(s) {
  const stacks = Array.from({ length: 26 }, () => []);
  let total = 0;
  for (let i = 0; i < s.length; i++) {
    const code = s.charCodeAt(i) - 97;
    if (stacks[25 - code].length) total += i - stacks[25 - code].pop();
    else stacks[code].push(i);
  }
  return total;
}

module.exports = { calculateScore };
