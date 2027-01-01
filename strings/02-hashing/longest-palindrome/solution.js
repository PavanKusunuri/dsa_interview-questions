function longestPalindromeLength(s) {
  const open = new Set();
  let pairs = 0;
  for (const c of s) {
    if (open.delete(c)) pairs += 2;
    else open.add(c);
  }
  return pairs + (open.size ? 1 : 0);
}

module.exports = { longestPalindromeLength };
