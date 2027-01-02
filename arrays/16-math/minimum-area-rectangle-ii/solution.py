from collections import defaultdict
from itertools import combinations
from math import inf, sqrt

def min_area_free_rect(points: list[list[int]]) -> float:
    diagonals = defaultdict(list)
    for (x1, y1), (x2, y2) in combinations(points, 2):
        diagonals[x1 + x2, y1 + y2, (x1 - x2) ** 2 + (y1 - y2) ** 2].append((x1, y1, x2, y2))
    best = inf
    for (sx, sy, _), group in diagonals.items():
        for (ax, ay, bx, by), (cx, cy, _, _) in combinations(group, 2):
            side1 = (cx - ax) ** 2 + (cy - ay) ** 2
            side2 = (cx - bx) ** 2 + (cy - by) ** 2
            best = min(best, sqrt(side1 * side2))
    return best if best < inf else 0
