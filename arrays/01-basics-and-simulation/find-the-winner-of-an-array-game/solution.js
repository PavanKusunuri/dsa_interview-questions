function getWinner(arr, k) {
  let best = arr[0];
  let wins = 0;
  for (let i = 1; i < arr.length && wins < k; i++) {
    if (arr[i] > best) {
      best = arr[i];
      wins = 1;
    } else wins++;
  }
  return best;
}

module.exports = { getWinner };
