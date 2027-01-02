function distanceBetweenBusStops(distance, start, destination) {
  const [a, b] = [Math.min(start, destination), Math.max(start, destination)];
  const sum = (list) => list.reduce((x, y) => x + y, 0);
  const oneWay = sum(distance.slice(a, b));
  return Math.min(oneWay, sum(distance) - oneWay);
}

module.exports = { distanceBetweenBusStops };
