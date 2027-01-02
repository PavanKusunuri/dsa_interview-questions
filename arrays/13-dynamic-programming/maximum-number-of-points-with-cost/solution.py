def max_points(points: list[list[int]]) -> int:
    best = points[0][:]
    n = len(best)
    for row in points[1:]:
        for c in range(1, n):
            best[c] = max(best[c], best[c - 1] - 1)
        for c in range(n - 2, -1, -1):
            best[c] = max(best[c], best[c + 1] - 1)
        best = [b + v for b, v in zip(best, row)]
    return max(best)
