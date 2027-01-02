def max_increase_keeping_skyline(grid: list[list[int]]) -> int:
    rows = [max(r) for r in grid]
    cols = [max(c) for c in zip(*grid)]
    return sum(min(rows[r], cols[c]) - v for r, row in enumerate(grid) for c, v in enumerate(row))
