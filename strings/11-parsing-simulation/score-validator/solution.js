function scoreValidator(events) {
  let score = 0;
  let wickets = 0;
  for (const event of events) {
    if (wickets === 10) break;
    if (event === 'W') wickets++;
    else if (event === 'WD' || event === 'NB') score++;
    else score += Number(event);
  }
  return [score, wickets];
}

module.exports = { scoreValidator };
