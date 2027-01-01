function movesToStamp(stamp, target) {
  const chars = [...target];
  const m = stamp.length;
  const used = [];
  const moves = [];
  let remaining = target.length;
  let progress = true;
  while (remaining && progress) {
    progress = false;
    for (let i = 0; i + m <= target.length; i++) {
      if (used[i] || ![...stamp].every((c, k) => chars[i + k] === '?' || chars[i + k] === c)) continue;
      for (let k = 0; k < m; k++) {
        if (chars[i + k] !== '?') remaining--;
        chars[i + k] = '?';
      }
      used[i] = progress = true;
      moves.push(i);
    }
  }
  return remaining ? [] : moves.reverse();
}

function stampingWorks(stamp, target) {
  const moves = movesToStamp(stamp, target);
  const board = new Array(target.length).fill('?');
  for (const i of moves) [...stamp].forEach((c, k) => (board[i + k] = c));
  return moves.length > 0 && board.join('') === target;
}

module.exports = { stampingWorks, movesToStamp };
