function secondsBetweenTimes(startTime, endTime) {
  const seconds = (time) => time.split(':').reduce((total, part) => total * 60 + Number(part), 0);
  return seconds(endTime) - seconds(startTime);
}

module.exports = { secondsBetweenTimes };
