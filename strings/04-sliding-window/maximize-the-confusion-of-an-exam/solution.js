function maxConsecutiveAnswers(answerKey, k) {
  const count = { T: 0, F: 0 };
  let left = 0;
  for (const c of answerKey) {
    count[c]++;
    if (Math.min(count.T, count.F) > k) count[answerKey[left++]]--;
  }
  return answerKey.length - left;
}

module.exports = { maxConsecutiveAnswers };
