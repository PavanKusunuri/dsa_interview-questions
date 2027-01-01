function removeInvalidParentheses(s) {
  const valid = (text) => {
    let depth = 0;
    for (const c of text) {
      if (c === '(') depth++;
      else if (c === ')' && --depth < 0) return false;
    }
    return depth === 0;
  };
  let level = new Set([s]);
  while (true) {
    const found = [...level].filter(valid);
    if (found.length) return found;
    const next = new Set();
    for (const t of level) {
      for (let i = 0; i < t.length; i++) {
        if (t[i] === '(' || t[i] === ')') next.add(t.slice(0, i) + t.slice(i + 1));
      }
    }
    level = next;
  }
}

module.exports = { removeInvalidParentheses };
