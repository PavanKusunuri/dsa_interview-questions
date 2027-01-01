function countDaysTogether(arriveAlice, leaveAlice, arriveBob, leaveBob) {
  const days = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  const day = (date) => {
    const [month, d] = date.split('-').map(Number);
    return days.slice(0, month - 1).reduce((a, b) => a + b, 0) + d;
  };
  const overlap = Math.min(day(leaveAlice), day(leaveBob)) - Math.max(day(arriveAlice), day(arriveBob)) + 1;
  return Math.max(0, overlap);
}

module.exports = { countDaysTogether };
