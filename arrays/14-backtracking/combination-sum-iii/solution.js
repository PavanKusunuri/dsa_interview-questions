function combinationSum3(k, n) {
  const result = [];
  const go = (start, path, rest) => {
    if (path.length === k) {
      if (rest === 0) result.push(path);
      return;
    }
    for (let d = start; d <= 9 && d <= rest; d++) go(d + 1, [...path, d], rest - d);
  };
  go(1, [], n);
  return result;
}

module.exports = { combinationSum3 };
