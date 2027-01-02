function kthSmallestPath(destination, k) {
  let [down, right] = destination;
  const choose = (n, r) => {
    let result = 1;
    for (let i = 1; i <= r; i++) result = (result * (n - r + i)) / i;
    return result;
  };
  let path = '';
  while (down || right) {
    const startingH = right ? choose(down + right - 1, down) : 0;
    if (k <= startingH) {
      path += 'H';
      right--;
    } else {
      k -= startingH;
      path += 'V';
      down--;
    }
  }
  return path;
}

module.exports = { kthSmallestPath };
