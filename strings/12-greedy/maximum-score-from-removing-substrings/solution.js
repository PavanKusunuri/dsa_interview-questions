function maximumGain(s, x, y) {
  let score = 0;
  const pairs = [['ab', x], ['ba', y]].sort((a, b) => b[1] - a[1]);
  for (const [pair, points] of pairs) {
    const stack = [];
    for (const c of s) {
      if (c === pair[1] && stack[stack.length - 1] === pair[0]) {
        stack.pop();
        score += points;
      } else stack.push(c);
    }
    s = stack.join('');
  }
  return score;
}

module.exports = { maximumGain };
