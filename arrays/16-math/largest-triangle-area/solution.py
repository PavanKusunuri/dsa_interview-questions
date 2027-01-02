from itertools import combinations

def largest_triangle_area(points: list[list[int]]) -> float:
    return max(abs((b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1]))
               for a, b, c in combinations(points, 3)) / 2
