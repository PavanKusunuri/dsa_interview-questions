def count_submatrices(grid: list[list[int]], k: int) -> int:
    columns = [0] * len(grid[0])
    total = 0
    for row in grid:
        running = 0
        for c, v in enumerate(row):
            columns[c] += v
            running += columns[c]
            total += running <= k
    return total
