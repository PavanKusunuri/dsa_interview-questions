def best_team_score(scores: list[int], ages: list[int]) -> int:
    players = sorted(zip(ages, scores))
    best = []
    for i, (_, score) in enumerate(players):
        best.append(score + max((best[j] for j in range(i) if players[j][1] <= score), default=0))
    return max(best)
