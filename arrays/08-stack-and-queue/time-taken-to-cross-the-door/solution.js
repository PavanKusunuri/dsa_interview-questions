function timeTaken(arrival, state) {
  const queues = [[], []];
  const head = [0, 0];
  const result = new Array(arrival.length).fill(0);
  const waiting = (d) => head[d] < queues[d].length;
  let i = 0;
  let time = 0;
  let direction = 1;
  while (i < arrival.length || waiting(0) || waiting(1)) {
    if (!waiting(0) && !waiting(1) && arrival[i] > time) {
      time = arrival[i];
      direction = 1;
    }
    for (; i < arrival.length && arrival[i] <= time; i++) queues[state[i]].push(i);
    if (!waiting(direction)) direction = 1 - direction;
    result[queues[direction][head[direction]++]] = time++;
  }
  return result;
}

module.exports = { timeTaken };
