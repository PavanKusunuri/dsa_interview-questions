function buddyStrings(s, goal) {
  if (s.length !== goal.length) return false;
  if (s === goal) return new Set(s).size < s.length;
  const diff = [];
  for (let i = 0; i < s.length; i++) {
    if (s[i] !== goal[i]) diff.push(i);
  }
  const [i, j] = diff;
  return diff.length === 2 && s[i] === goal[j] && s[j] === goal[i];
}

module.exports = { buddyStrings };
