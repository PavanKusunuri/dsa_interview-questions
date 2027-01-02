def max_score(n: int, k: int, stayScore: list[list[int]], travelScore: list[list[int]]) -> int:
    into = list(zip(*travelScore))
    best = [0] * n
    for stay in stayScore:
        best = [max(best[c] + stay[c], max(a + b for a, b in zip(best, into[c]))) for c in range(n)]
    return max(best)
