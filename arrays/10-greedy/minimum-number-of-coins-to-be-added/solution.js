function minimumAddedCoins(coins, target) {
  const ordered = [...coins].sort((a, b) => a - b);
  let reach = 0;
  let added = 0;
  let i = 0;
  while (reach < target) {
    if (i < ordered.length && ordered[i] <= reach + 1) reach += ordered[i++];
    else {
      reach += reach + 1;
      added++;
    }
  }
  return added;
}

module.exports = { minimumAddedCoins };
