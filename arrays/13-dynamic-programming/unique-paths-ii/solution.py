def unique_paths_with_obstacles(grid: list[list[int]]) -> int:
    row = [1] + [0] * (len(grid[0]) - 1)
    for line in grid:
        for c, blocked in enumerate(line):
            if blocked:
                row[c] = 0
            elif c:
                row[c] += row[c - 1]
    return row[-1]
