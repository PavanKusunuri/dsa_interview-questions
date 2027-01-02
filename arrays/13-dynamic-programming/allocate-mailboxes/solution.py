from math import inf

def min_distance(houses: list[int], k: int) -> int:
    houses = sorted(houses)
    n = len(houses)
    cost = [[0] * n for _ in range(n)]
    for i in range(n - 1, -1, -1):
        for j in range(i + 1, n):
            cost[i][j] = (cost[i + 1][j - 1] if j - i > 1 else 0) + houses[j] - houses[i]
    best = [0] + [inf] * n
    for _ in range(k):
        best = [0] + [min(best[i] + cost[i][j - 1] for i in range(j)) for j in range(1, n + 1)]
    return best[n]
