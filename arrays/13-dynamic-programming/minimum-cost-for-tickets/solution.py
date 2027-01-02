def mincost_tickets(days: list[int], costs: list[int]) -> int:
    travel = set(days)
    best = [0] * (days[-1] + 1)
    for d in range(1, days[-1] + 1):
        if d not in travel:
            best[d] = best[d - 1]
        else:
            best[d] = min(best[max(0, d - span)] + cost for span, cost in zip((1, 7, 30), costs))
    return best[-1]
