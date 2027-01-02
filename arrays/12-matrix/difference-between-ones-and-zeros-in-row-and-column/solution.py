def ones_minus_zeros(grid: list[list[int]]) -> list[list[int]]:
    rows = [2 * sum(row) - len(row) for row in grid]
    cols = [2 * sum(col) - len(col) for col in zip(*grid)]
    return [[r + c for c in cols] for r in rows]
