from itertools import combinations

def num_points(darts: list[list[int]], r: int) -> int:
    best = 1
    for (ax, ay), (bx, by) in combinations(darts, 2):
        dx, dy = bx - ax, by - ay
        d = (dx * dx + dy * dy) ** 0.5
        if d > 2 * r:
            continue
        height = max(0, r * r - d * d / 4) ** 0.5
        for side in (1, -1):
            cx = (ax + bx) / 2 - side * height * dy / d
            cy = (ay + by) / 2 + side * height * dx / d
            inside = sum((x - cx) ** 2 + (y - cy) ** 2 <= r * r + 1e-5 for x, y in darts)
            best = max(best, inside)
    return best
