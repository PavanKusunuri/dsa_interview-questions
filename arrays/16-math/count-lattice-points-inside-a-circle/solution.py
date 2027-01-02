from math import isqrt

def count_lattice_points(circles: list[list[int]]) -> int:
    points = set()
    for x, y, r in circles:
        for i in range(x - r, x + r + 1):
            half = isqrt(r * r - (i - x) ** 2)
            points.update((i, j) for j in range(y - half, y + half + 1))
    return len(points)
