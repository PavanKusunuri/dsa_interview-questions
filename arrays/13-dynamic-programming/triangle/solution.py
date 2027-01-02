def minimum_total(triangle: list[list[int]]) -> int:
    best = triangle[-1][:]
    for row in reversed(triangle[:-1]):
        best = [x + min(best[i], best[i + 1]) for i, x in enumerate(row)]
    return best[0]
