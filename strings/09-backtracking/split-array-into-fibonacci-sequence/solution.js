function splitIntoFibonacci(num) {
  const path = [];
  const backtrack = (start) => {
    if (start === num.length) return path.length >= 3;
    for (let end = start + 1; end <= num.length; end++) {
      if (end > start + 1 && num[start] === '0') break;
      const value = Number(num.slice(start, end));
      if (value >= 2 ** 31) break;
      if (path.length >= 2) {
        const need = path[path.length - 1] + path[path.length - 2];
        if (value < need) continue;
        if (value > need) break;
      }
      path.push(value);
      if (backtrack(end)) return true;
      path.pop();
    }
    return false;
  };
  return backtrack(0) ? path : [];
}

module.exports = { splitIntoFibonacci };
