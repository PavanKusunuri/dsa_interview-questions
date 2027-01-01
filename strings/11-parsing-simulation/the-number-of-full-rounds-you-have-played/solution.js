function numberOfRounds(loginTime, logoutTime) {
  const minutes = (t) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
  const start = minutes(loginTime);
  let end = minutes(logoutTime);
  if (end < start) end += 24 * 60;
  return Math.max(0, Math.floor(end / 15) - Math.ceil(start / 15));
}

module.exports = { numberOfRounds };
