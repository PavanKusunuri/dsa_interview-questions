def minimum_area(grid: list[list[int]]) -> int:
    rows = [r for r, row in enumerate(grid) if 1 in row]
    cols = [c for c, col in enumerate(zip(*grid)) if 1 in col]
    return (rows[-1] - rows[0] + 1) * (cols[-1] - cols[0] + 1)
