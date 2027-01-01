def rank_teams(votes: list[str]) -> str:
    size = len(votes[0])
    tally = {team: [0] * size for team in votes[0]}
    for vote in votes:
        for position, team in enumerate(vote):
            tally[team][position] -= 1
    return "".join(sorted(tally, key=lambda t: (tally[t], t)))
