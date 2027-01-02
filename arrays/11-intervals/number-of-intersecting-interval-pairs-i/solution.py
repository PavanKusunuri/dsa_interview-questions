from itertools import combinations

def count_intersecting_intervals(intervals: list[list[int]]) -> int:
    return sum(a <= d and c <= b for (a, b), (c, d) in combinations(intervals, 2))
