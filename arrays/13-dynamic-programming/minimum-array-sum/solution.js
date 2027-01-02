function minArraySum(nums, k, op1, op2) {
  let best = Array.from({ length: op1 + 1 }, () => new Array(op2 + 1).fill(0));
  for (const x of nums) {
    const half = Math.ceil(x / 2);
    const choices = [[x, 0, 0], [half, 1, 0]];
    if (x >= k) choices.push([x - k, 0, 1], [Math.ceil((x - k) / 2), 1, 1]);
    if (half >= k) choices.push([half - k, 1, 1]);
    best = best.map((row, i) =>
      row.map((_, j) => {
        let result = Infinity;
        for (const [value, a, b] of choices) if (a <= i && b <= j) result = Math.min(result, best[i - a][j - b] + value);
        return result;
      }),
    );
  }
  return best[op1][op2];
}

module.exports = { minArraySum };
