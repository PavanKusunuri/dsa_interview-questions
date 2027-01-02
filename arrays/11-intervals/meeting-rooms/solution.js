function canAttendMeetings(intervals) {
  const sorted = [...intervals].sort((a, b) => a[0] - b[0]);
  return sorted.every((meeting, i) => !i || sorted[i - 1][1] <= meeting[0]);
}

module.exports = { canAttendMeetings };
