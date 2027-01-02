function maxStudentsOnBench(students) {
  const benches = new Map();
  for (const [student, bench] of students) {
    if (!benches.has(bench)) benches.set(bench, new Set());
    benches.get(bench).add(student);
  }
  return Math.max(0, ...[...benches.values()].map((s) => s.size));
}

module.exports = { maxStudentsOnBench };
