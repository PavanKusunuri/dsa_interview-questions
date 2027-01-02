function countStudents(students, sandwiches) {
  const wants = [0, 0];
  for (const s of students) wants[s]++;
  for (const s of sandwiches) {
    if (!wants[s]) break;
    wants[s]--;
  }
  return wants[0] + wants[1];
}

module.exports = { countStudents };
