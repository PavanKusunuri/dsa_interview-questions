from bisect import bisect_left, bisect_right
from itertools import pairwise

def max_walls(robots: list[int], distance: list[int], walls: list[int]) -> int:
    bots = sorted(zip(robots, distance))
    walls = sorted(walls)

    def count(low, high):
        return max(0, bisect_right(walls, high) - bisect_left(walls, low))

    first, reach = bots[0]
    left, right = count(first - reach, first - 1), 0
    for (p, d), (q, e) in pairwise(bots):
        gap = count(p + 1, q - 1)
        ahead = count(p + 1, min(p + d, q - 1))
        behind = count(max(q - e, p + 1), q - 1)
        left, right = (
            max(left + behind, right + min(gap, ahead + behind)),
            max(left, right + ahead),
        )
    last, reach = bots[-1]
    at_robots = sum(count(p, p) for p, _ in bots)
    return max(left, right + count(last + 1, last + reach)) + at_robots
