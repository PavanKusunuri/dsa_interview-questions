function topStudents(positiveFeedback, negativeFeedback, report, studentId, k) {
  const good = new Set(positiveFeedback);
  const bad = new Set(negativeFeedback);
  return report
    .map((text, i) => [
      text.split(' ').reduce((s, w) => s + (good.has(w) ? 3 : bad.has(w) ? -1 : 0), 0),
      studentId[i],
    ])
    .sort((a, b) => b[0] - a[0] || a[1] - b[1])
    .slice(0, k)
    .map(([, id]) => id);
}

module.exports = { topStudents };
