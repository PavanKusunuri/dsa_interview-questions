from collections import Counter, defaultdict
from itertools import combinations
from math import gcd

def count_trapezoids(points: list[list[int]]) -> int:
    lines = defaultdict(Counter)
    middles = defaultdict(Counter)
    for (x1, y1), (x2, y2) in combinations(points, 2):
        dx, dy = x2 - x1, y2 - y1
        g = gcd(dx, dy)
        dx, dy = dx // g, dy // g
        if dx < 0 or (dx == 0 and dy < 0):
            dx, dy = -dx, -dy
        lines[dx, dy][dx * y1 - dy * x1] += 1
        middles[x1 + x2, y1 + y2][dx, dy] += 1

    def pairs(groups):
        total = 0
        for counts in groups.values():
            earlier = 0
            for c in counts.values():
                total += c * earlier
                earlier += c
        return total

    return pairs(lines) - pairs(middles)
