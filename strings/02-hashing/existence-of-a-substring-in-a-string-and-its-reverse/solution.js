function isSubstringPresent(s) {
  const backwards = [...s].reverse().join('');
  for (let i = 0; i + 1 < s.length; i++) if (backwards.includes(s.slice(i, i + 2))) return true;
  return false;
}

module.exports = { isSubstringPresent };
