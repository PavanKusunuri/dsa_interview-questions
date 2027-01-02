def min_total_distance(grid):
    rows = [r for r, row in enumerate(grid) for v in row if v]
    cols = [c for c in range(len(grid[0])) for row in grid if row[c]]
    return sum(sum(abs(x - points[len(points) // 2]) for x in points) for points in (rows, cols))
