from collections import Counter

def number_of_boomerangs(points: list[list[int]]) -> int:
    total = 0
    for x1, y1 in points:
        groups = Counter((x1 - x2) ** 2 + (y1 - y2) ** 2 for x2, y2 in points)
        total += sum(m * (m - 1) for m in groups.values())
    return total
