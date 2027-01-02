function wordSquares(words) {
  const sorted = [...words].sort();
  const result = [];
  for (const top of sorted) {
    for (const left of sorted) {
      if (left === top || top[0] !== left[0]) continue;
      for (const right of sorted) {
        if (right === top || right === left || top[3] !== right[0]) continue;
        for (const bottom of sorted) {
          if (bottom === top || bottom === left || bottom === right) continue;
          if (bottom[0] === left[3] && bottom[3] === right[3]) result.push([top, left, right, bottom]);
        }
      }
    }
  }
  return result;
}

module.exports = { wordSquares };
