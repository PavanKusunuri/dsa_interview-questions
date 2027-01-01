function canConstruct(ransomNote, magazine) {
  const count = {};
  for (const c of magazine) count[c] = (count[c] ?? 0) + 1;
  for (const c of ransomNote) {
    if (!count[c]) return false;
    count[c]--;
  }
  return true;
}

module.exports = { canConstruct };
