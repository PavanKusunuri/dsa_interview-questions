def max_area(coords: list[list[int]]) -> int:
    best = 0
    for points in (coords, [(y, x) for x, y in coords]):
        low, high = {}, {}
        for x, y in points:
            low[x] = min(low.get(x, y), y)
            high[x] = max(high.get(x, y), y)
        left, right = min(low), max(low)
        for x in low:
            best = max(best, (high[x] - low[x]) * max(x - left, right - x))
    return best or -1
