from math import inf

def min_day_k_variants(points, k):
    best = inf
    for x in range(1, 101):
        for y in range(1, 101):
            distances = sorted(abs(x - a) + abs(y - b) for a, b in points)
            best = min(best, distances[k - 1])
    return best
