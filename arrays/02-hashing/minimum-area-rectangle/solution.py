from itertools import combinations
from math import inf

def min_area_rect(points: list[list[int]]) -> int:
    have = set(map(tuple, points))
    best = inf
    for (x1, y1), (x2, y2) in combinations(points, 2):
        if x1 != x2 and y1 != y2 and (x1, y2) in have and (x2, y1) in have:
            best = min(best, abs((x2 - x1) * (y2 - y1)))
    return best if best < inf else 0
