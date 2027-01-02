function encode(s) {
  const memo = new Map();
  const best = (t) => {
    if (memo.has(t)) return memo.get(t);
    let result = t;
    const period = (t + t).indexOf(t, 1);
    if (period < t.length) {
      const candidate = `${t.length / period}[${best(t.slice(0, period))}]`;
      if (candidate.length < result.length) result = candidate;
    }
    for (let i = 1; i < t.length; i++) {
      const candidate = best(t.slice(0, i)) + best(t.slice(i));
      if (candidate.length < result.length) result = candidate;
    }
    memo.set(t, result);
    return result;
  };
  return best(s);
}

module.exports = { encode };
