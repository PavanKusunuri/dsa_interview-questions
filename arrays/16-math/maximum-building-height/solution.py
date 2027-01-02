from itertools import pairwise

def max_building(n: int, restrictions: list[list[int]]) -> int:
    points = sorted([[1, 0]] + restrictions)
    if points[-1][0] != n:
        points.append([n, n - 1])
    for a, b in pairwise(points):
        b[1] = min(b[1], a[1] + b[0] - a[0])
    for i in range(len(points) - 2, -1, -1):
        points[i][1] = min(points[i][1], points[i + 1][1] + points[i + 1][0] - points[i][0])
    return max((a[1] + b[1] + b[0] - a[0]) // 2 for a, b in pairwise(points))
