function maxTurbulenceSize(arr) {
  let best = 1;
  let up = 1;
  let down = 1;
  for (let i = 1; i < arr.length; i++) {
    [up, down] = [arr[i] > arr[i - 1] ? down + 1 : 1, arr[i] < arr[i - 1] ? up + 1 : 1];
    best = Math.max(best, up, down);
  }
  return best;
}

module.exports = { maxTurbulenceSize };
