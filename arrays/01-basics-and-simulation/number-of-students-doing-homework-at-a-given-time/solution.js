function busyStudent(startTime, endTime, queryTime) {
  return startTime.filter((s, i) => s <= queryTime && queryTime <= endTime[i]).length;
}

module.exports = { busyStudent };
