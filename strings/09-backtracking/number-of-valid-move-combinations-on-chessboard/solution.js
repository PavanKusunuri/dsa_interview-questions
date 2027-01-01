function countCombinations(pieces, positions) {
  const straight = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  const diagonal = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
  const directions = { rook: straight, bishop: diagonal, queen: [...straight, ...diagonal] };
  const options = pieces.map((piece, i) => {
    const [r, c] = positions[i];
    const moves = [[r, c, 0, 0, 0]];
    for (const [dr, dc] of directions[piece]) {
      for (let d = 1; d < 8; d++) {
        const x = r + dr * d;
        const y = c + dc * d;
        if (x >= 1 && x <= 8 && y >= 1 && y <= 8) moves.push([r, c, dr, dc, d]);
      }
    }
    return moves;
  });
  const clash = (a, b) => {
    for (let t = 0; t <= Math.max(a[4], b[4]); t++) {
      const x = Math.min(t, a[4]);
      const y = Math.min(t, b[4]);
      if (a[0] + a[2] * x === b[0] + b[2] * y && a[1] + a[3] * x === b[1] + b[3] * y) return true;
    }
    return false;
  };
  const chosen = [];
  const place = (i) => {
    if (i === options.length) return 1;
    let total = 0;
    for (const move of options[i]) {
      if (chosen.some((other) => clash(move, other))) continue;
      chosen.push(move);
      total += place(i + 1);
      chosen.pop();
    }
    return total;
  };
  return place(0);
}

module.exports = { countCombinations };
