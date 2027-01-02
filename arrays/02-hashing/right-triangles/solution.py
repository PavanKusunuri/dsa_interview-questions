def number_of_right_triangles(grid: list[list[int]]) -> int:
    rows = [sum(row) for row in grid]
    cols = [sum(col) for col in zip(*grid)]
    return sum((rows[r] - 1) * (cols[c] - 1) for r, row in enumerate(grid) for c, v in enumerate(row) if v)
