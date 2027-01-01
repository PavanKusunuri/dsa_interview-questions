function findWordsInBoard(board, words) {
  const root = new Map();
  for (const word of words) {
    let node = root;
    for (const c of word) {
      if (!node.has(c)) node.set(c, new Map());
      node = node.get(c);
    }
    node.set('$', word);
  }
  const found = [];
  const dfs = (r, c, parent) => {
    const letter = board[r]?.[c];
    const node = parent.get(letter);
    if (!node) return;
    if (node.has('$')) {
      found.push(node.get('$'));
      node.delete('$');
    }
    board[r][c] = '#';
    dfs(r + 1, c, node);
    dfs(r - 1, c, node);
    dfs(r, c + 1, node);
    dfs(r, c - 1, node);
    board[r][c] = letter;
    if (node.size === 0) parent.delete(letter);
  };
  board.forEach((row, r) => row.forEach((_, c) => dfs(r, c, root)));
  return found;
}

module.exports = { findWordsInBoard };
