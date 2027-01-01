function diffWaysToCompute(expression) {
  const memo = new Map();
  const solve = (text) => {
    if (/^\d+$/.test(text)) return [Number(text)];
    if (memo.has(text)) return memo.get(text);
    const result = [];
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (!'+-*'.includes(c)) continue;
      for (const a of solve(text.slice(0, i))) {
        for (const b of solve(text.slice(i + 1))) {
          result.push(c === '+' ? a + b : c === '-' ? a - b : a * b);
        }
      }
    }
    memo.set(text, result);
    return result;
  };
  return solve(expression);
}

module.exports = { diffWaysToCompute };
