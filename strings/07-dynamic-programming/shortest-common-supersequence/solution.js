function shortestCommonSupersequence(str1, str2) {
  const n = str1.length;
  const m = str2.length;
  const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      dp[i][j] =
        str1[i - 1] === str2[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
    }
  }
  const result = [];
  let i = n;
  let j = m;
  while (i && j) {
    if (str1[i - 1] === str2[j - 1]) {
      result.push(str1[i - 1]);
      i--;
      j--;
    } else if (dp[i - 1][j] >= dp[i][j - 1]) result.push(str1[--i]);
    else result.push(str2[--j]);
  }
  return str1.slice(0, i) + str2.slice(0, j) + result.reverse().join('');
}

module.exports = { shortestCommonSupersequence };
