function carPooling(trips, capacity) {
  const change = new Array(1001).fill(0);
  for (const [people, start, end] of trips) {
    change[start] += people;
    change[end] -= people;
  }
  let load = 0;
  return change.every((c) => (load += c) <= capacity);
}

module.exports = { carPooling };
