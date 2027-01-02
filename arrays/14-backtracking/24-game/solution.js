function judgePoint24(cards) {
  const solve = (values) => {
    if (values.length === 1) return Math.abs(values[0] - 24) < 1e-6;
    for (let i = 0; i < values.length; i++) {
      for (let j = 0; j < values.length; j++) {
        if (i === j) continue;
        const [a, b] = [values[i], values[j]];
        const rest = values.filter((_, k) => k !== i && k !== j);
        const results = [a + b, a - b, a * b];
        if (Math.abs(b) > 1e-9) results.push(a / b);
        if (results.some((r) => solve([...rest, r]))) return true;
      }
    }
    return false;
  };
  return solve(cards);
}

module.exports = { judgePoint24 };
