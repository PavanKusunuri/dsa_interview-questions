function stoneGameV(stoneValue) {
  const n = stoneValue.length;
  if (n === 1) return 0;
  const p = [0];
  for (const x of stoneValue) p.push(p[p.length - 1] + x);
  const left = Array.from({ length: n }, () => new Array(n).fill(0));
  const right = Array.from({ length: n }, () => new Array(n).fill(0));
  let score = 0;
  for (let i = n - 1; i >= 0; i--) {
    left[i][i] = right[i][i] = stoneValue[i];
    for (let j = i + 1, mid = i; j < n; j++) {
      const total = p[j + 1] - p[i];
      while ((p[mid + 1] - p[i]) * 2 < total) mid++;
      score = 0;
      if ((p[mid + 1] - p[i]) * 2 === total) score = Math.max(left[i][mid], right[mid + 1][j]);
      else {
        if (mid > i) score = left[i][mid - 1];
        if (mid < j) score = Math.max(score, right[mid + 1][j]);
      }
      left[i][j] = Math.max(left[i][j - 1], total + score);
      right[i][j] = Math.max(right[i + 1][j], total + score);
    }
  }
  return score;
}

module.exports = { stoneGameV };
