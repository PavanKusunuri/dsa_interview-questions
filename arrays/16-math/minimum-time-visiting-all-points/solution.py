from itertools import pairwise

def min_time_to_visit_all_points(points: list[list[int]]) -> int:
    return sum(max(abs(a - c), abs(b - d)) for (a, b), (c, d) in pairwise(points))
