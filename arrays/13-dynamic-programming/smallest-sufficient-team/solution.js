function smallestSufficientTeam(req_skills, people) {
  const bit = new Map(req_skills.map((skill, i) => [skill, 1 << i]));
  const team = new Map([[0, []]]);
  people.forEach((skills, i) => {
    const mask = skills.reduce((m, s) => m | bit.get(s), 0);
    for (const [have, members] of [...team]) {
      const merged = have | mask;
      if (merged !== have && (!team.has(merged) || team.get(merged).length > members.length + 1)) {
        team.set(merged, [...members, i]);
      }
    }
  });
  return team.get((1 << req_skills.length) - 1);
}

module.exports = { smallestSufficientTeam };
