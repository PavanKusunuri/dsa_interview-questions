from math import inf

def min_skips(dist: list[int], speed: int, hours_before: int) -> int:
    best = [0] + [inf] * len(dist)
    for d in dist[:-1]:
        for j in range(len(dist) - 1, -1, -1):
            rest = (best[j] + d + speed - 1) // speed * speed if best[j] < inf else inf
            best[j] = min(rest, best[j - 1] + d if j else inf)
    for j, time in enumerate(best):
        if time + dist[-1] <= hours_before * speed:
            return j
    return -1
