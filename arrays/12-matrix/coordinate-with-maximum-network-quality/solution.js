function bestCoordinate(towers, radius) {
  let best = 0;
  let answer = [0, 0];
  for (let x = 0; x <= 50; x++) {
    for (let y = 0; y <= 50; y++) {
      let quality = 0;
      for (const [tx, ty, q] of towers) {
        const square = (x - tx) ** 2 + (y - ty) ** 2;
        if (square <= radius * radius) quality += Math.floor(q / (1 + Math.sqrt(square)));
      }
      if (quality > best) {
        best = quality;
        answer = [x, y];
      }
    }
  }
  return answer;
}

module.exports = { bestCoordinate };
