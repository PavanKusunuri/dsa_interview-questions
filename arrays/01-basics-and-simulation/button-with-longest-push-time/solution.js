function buttonWithLongestTime(events) {
  let longest = 0;
  let answer = 0;
  let previous = 0;
  for (const [button, time] of events) {
    const took = time - previous;
    if (took > longest || (took === longest && button < answer)) {
      longest = took;
      answer = button;
    }
    previous = time;
  }
  return answer;
}

module.exports = { buttonWithLongestTime };
