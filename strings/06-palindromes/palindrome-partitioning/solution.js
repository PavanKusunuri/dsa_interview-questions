function partition(s) {
  const result = [];
  const path = [];
  const isPalindrome = (i, j) => {
    while (i < j) {
      if (s[i++] !== s[j--]) return false;
    }
    return true;
  };
  const backtrack = (start) => {
    if (start === s.length) {
      result.push([...path]);
      return;
    }
    for (let end = start; end < s.length; end++) {
      if (isPalindrome(start, end)) {
        path.push(s.slice(start, end + 1));
        backtrack(end + 1);
        path.pop();
      }
    }
  };
  backtrack(0);
  return result;
}

module.exports = { partition };
