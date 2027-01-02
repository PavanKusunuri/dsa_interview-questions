def smallest_sufficient_team(req_skills: list[str], people: list[list[str]]) -> list[int]:
    bit = {skill: 1 << i for i, skill in enumerate(req_skills)}
    team = {0: []}
    for i, skills in enumerate(people):
        mask = sum(bit[s] for s in skills)
        for have, members in list(team.items()):
            merged = have | mask
            if merged != have and (merged not in team or len(team[merged]) > len(members) + 1):
                team[merged] = members + [i]
    return team[(1 << len(req_skills)) - 1]
