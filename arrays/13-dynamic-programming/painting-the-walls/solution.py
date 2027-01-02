from math import inf

def paint_walls(cost: list[int], time: list[int]) -> int:
    n = len(cost)
    best = [0] + [inf] * n
    for c, t in zip(cost, time):
        for j in range(n, 0, -1):
            best[j] = min(best[j], best[max(0, j - t - 1)] + c)
    return best[n]
