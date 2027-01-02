def has_valid_path(grid: list[list[str]]) -> bool:
    row = [1] + [0] * (len(grid[0]) - 1)  # bit b set: balance b is reachable
    for line in grid:
        left = 0
        for c, ch in enumerate(line):
            here = row[c] | left
            row[c] = left = here << 1 if ch == "(" else here >> 1
    return bool(row[-1] & 1)
