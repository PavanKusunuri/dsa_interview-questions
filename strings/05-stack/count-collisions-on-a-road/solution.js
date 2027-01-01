function countCollisions(directions) {
  const middle = directions.replace(/^L+/, '').replace(/R+$/, '');
  return middle.replace(/S/g, '').length;
}

module.exports = { countCollisions };
