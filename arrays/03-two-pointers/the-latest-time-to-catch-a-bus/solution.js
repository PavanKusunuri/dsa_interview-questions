function latestTimeCatchTheBus(buses, passengers, capacity) {
  const people = [...passengers].sort((a, b) => a - b);
  const times = [...buses].sort((a, b) => a - b);
  let i = 0;
  let load = 0;
  for (const bus of times) {
    load = 0;
    while (i < people.length && load < capacity && people[i] <= bus) {
      i++;
      load++;
    }
  }
  let best = load < capacity ? times[times.length - 1] : people[i - 1];
  const taken = new Set(people);
  while (taken.has(best)) best--;
  return best;
}

module.exports = { latestTimeCatchTheBus };
