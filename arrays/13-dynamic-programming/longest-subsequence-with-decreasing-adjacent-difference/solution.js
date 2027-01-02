function longestSubsequence(nums) {
  const best = Array.from({ length: 301 }, () => new Array(300).fill(0));
  let answer = 0;
  for (const x of nums) {
    const row = best[x];
    let length = 1;
    for (let d = 299; d >= 0; d--) {
      if (x - d >= 1 && best[x - d][d] >= length) length = best[x - d][d] + 1;
      if (d && x + d <= 300 && best[x + d][d] >= length) length = best[x + d][d] + 1;
      if (length > row[d]) row[d] = length;
    }
    answer = Math.max(answer, row[0]);
  }
  return answer;
}

module.exports = { longestSubsequence };
