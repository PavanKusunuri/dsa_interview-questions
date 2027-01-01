function shortestPalindrome(s) {
  const reversed = [...s].reverse().join('');
  const text = `${s}#${reversed}`;
  const fail = new Array(text.length).fill(0);
  for (let i = 1; i < text.length; i++) {
    let k = fail[i - 1];
    while (k && text[i] !== text[k]) k = fail[k - 1];
    fail[i] = k + (text[i] === text[k] ? 1 : 0);
  }
  return reversed.slice(0, s.length - fail[text.length - 1]) + s;
}

module.exports = { shortestPalindrome };
