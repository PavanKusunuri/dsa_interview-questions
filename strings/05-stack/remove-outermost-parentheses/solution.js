function removeOuterParentheses(s) {
  let result = '';
  let depth = 0;
  for (const c of s) {
    if (c === ')') depth--;
    if (depth) result += c;
    if (c === '(') depth++;
  }
  return result;
}

module.exports = { removeOuterParentheses };
