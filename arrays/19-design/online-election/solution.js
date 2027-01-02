// first index whose value is > x
const upperBound = (a, x) => {
  let low = 0;
  let high = a.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (a[mid] <= x) low = mid + 1;
    else high = mid;
  }
  return low;
};
class TopVotedCandidate {
  constructor(persons, times) {
    this.times = times;
    const votes = new Map();
    let leader = persons[0];
    this.leaders = persons.map((person) => {
      votes.set(person, (votes.get(person) ?? 0) + 1);
      if (votes.get(person) >= votes.get(leader)) leader = person;
      return leader;
    });
  }

  q(t) {
    return this.leaders[upperBound(this.times, t) - 1];
  }
}

module.exports = { TopVotedCandidate };
