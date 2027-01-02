function earliestFullBloom(plantTime, growTime) {
  let day = 0;
  let bloom = 0;
  for (const i of plantTime.map((_, i) => i).sort((a, b) => growTime[b] - growTime[a])) {
    day += plantTime[i];
    bloom = Math.max(bloom, day + growTime[i]);
  }
  return bloom;
}

module.exports = { earliestFullBloom };
