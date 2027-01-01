function minimizeResult(expression) {
  const [left, right] = expression.split('+');
  let best = Infinity;
  let answer = '';
  for (let i = 0; i < left.length; i++) {
    for (let j = 1; j <= right.length; j++) {
      const inside = Number(left.slice(i)) + Number(right.slice(0, j));
      const value = Number(left.slice(0, i) || 1) * inside * Number(right.slice(j) || 1);
      if (value < best) {
        best = value;
        answer = `${left.slice(0, i)}(${left.slice(i)}+${right.slice(0, j)})${right.slice(j)}`;
      }
    }
  }
  return answer;
}

module.exports = { minimizeResult };
