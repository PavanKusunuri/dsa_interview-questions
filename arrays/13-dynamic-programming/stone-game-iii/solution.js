function stoneGameIII(stoneValue) {
  let following = [0, 0, 0]; // best difference from i+1, i+2, i+3
  for (let i = stoneValue.length - 1; i >= 0; i--) {
    let taken = 0;
    let best = -Infinity;
    for (let x = 0; x < 3 && i + x < stoneValue.length; x++) {
      taken += stoneValue[i + x];
      best = Math.max(best, taken - following[x]);
    }
    following = [best, following[0], following[1]];
  }
  return following[0] > 0 ? 'Alice' : following[0] < 0 ? 'Bob' : 'Tie';
}

module.exports = { stoneGameIII };
