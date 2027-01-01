function squareIsWhite(coordinates) {
  return (coordinates.charCodeAt(0) + Number(coordinates[1])) % 2 === 1;
}

module.exports = { squareIsWhite };
