function strStr(haystack, needle) {
  if (!needle) return 0;
  const fail = new Array(needle.length).fill(0);
  for (let i = 1; i < needle.length; i++) {
    let k = fail[i - 1];
    while (k && needle[i] !== needle[k]) k = fail[k - 1];
    fail[i] = k + (needle[i] === needle[k] ? 1 : 0);
  }
  for (let i = 0, k = 0; i < haystack.length; i++) {
    while (k && haystack[i] !== needle[k]) k = fail[k - 1];
    if (haystack[i] === needle[k]) k++;
    if (k === needle.length) return i - k + 1;
  }
  return -1;
}

module.exports = { strStr };
