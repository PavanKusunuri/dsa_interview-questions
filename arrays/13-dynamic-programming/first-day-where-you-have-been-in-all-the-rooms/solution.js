function firstDayBeenInAllRooms(nextVisit) {
  const MOD = 1000000007;
  const day = new Array(nextVisit.length).fill(0);
  for (let i = 1; i < nextVisit.length; i++) {
    day[i] = (2 * day[i - 1] - day[nextVisit[i - 1]] + 2 + MOD) % MOD;
  }
  return day[day.length - 1];
}

module.exports = { firstDayBeenInAllRooms };
