function numberOfWays(corridor) {
  const seats = [];
  for (let i = 0; i < corridor.length; i++) if (corridor[i] === 'S') seats.push(i);
  if (!seats.length || seats.length % 2) return 0;
  let ways = 1n;
  for (let i = 2; i < seats.length; i += 2) {
    ways = (ways * BigInt(seats[i] - seats[i - 1])) % 1000000007n;
  }
  return Number(ways);
}

module.exports = { numberOfWays };
