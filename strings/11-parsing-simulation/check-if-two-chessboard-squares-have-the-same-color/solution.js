function checkTwoChessboards(coordinate1, coordinate2) {
  const colour = (square) => (square.charCodeAt(0) + Number(square[1])) % 2;
  return colour(coordinate1) === colour(coordinate2);
}

module.exports = { checkTwoChessboards };
