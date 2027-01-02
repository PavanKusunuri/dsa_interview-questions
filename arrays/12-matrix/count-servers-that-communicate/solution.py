def count_servers(grid: list[list[int]]) -> int:
    rows = [sum(r) for r in grid]
    cols = [sum(c) for c in zip(*grid)]
    return sum(v and (rows[r] > 1 or cols[c] > 1) for r, row in enumerate(grid) for c, v in enumerate(row))
