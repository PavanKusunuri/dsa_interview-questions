function stringPermutations(s) {
  const chars = [...s].sort();
  const used = new Array(chars.length).fill(false);
  const result = [];
  const path = [];
  const backtrack = () => {
    if (path.length === chars.length) {
      result.push(path.join(''));
      return;
    }
    for (let i = 0; i < chars.length; i++) {
      if (used[i] || (i && chars[i - 1] === chars[i] && !used[i - 1])) continue;
      used[i] = true;
      path.push(chars[i]);
      backtrack();
      path.pop();
      used[i] = false;
    }
  };
  backtrack();
  return result;
}

module.exports = { stringPermutations };
