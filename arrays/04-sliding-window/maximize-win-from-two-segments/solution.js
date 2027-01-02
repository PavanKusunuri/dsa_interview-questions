function maximizeWin(prizePositions, k) {
  const best = new Array(prizePositions.length + 1).fill(0);
  let left = 0;
  let answer = 0;
  prizePositions.forEach((x, right) => {
    while (x - prizePositions[left] > k) left++;
    const size = right - left + 1;
    answer = Math.max(answer, size + best[left]);
    best[right + 1] = Math.max(best[right], size);
  });
  return answer;
}

module.exports = { maximizeWin };
