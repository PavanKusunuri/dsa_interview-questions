function generateParenthesis(n) {
  const result = [];
  const backtrack = (current, opens, closes) => {
    if (current.length === 2 * n) {
      result.push(current);
      return;
    }
    if (opens < n) backtrack(current + '(', opens + 1, closes);
    if (closes < opens) backtrack(current + ')', opens, closes + 1);
  };
  backtrack('', 0, 0);
  return result;
}

module.exports = { generateParenthesis };
