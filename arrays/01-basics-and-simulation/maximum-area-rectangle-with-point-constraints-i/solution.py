from itertools import combinations

def max_rectangle_area(points: list[list[int]]) -> int:
    have = {tuple(p) for p in points}
    best = -1
    for (a, b), (c, d) in combinations(sorted(have), 2):
        if a < c and b < d and (a, d) in have and (c, b) in have:
            if sum(a <= x <= c and b <= y <= d for x, y in have) == 4:
                best = max(best, (c - a) * (d - b))
    return best
