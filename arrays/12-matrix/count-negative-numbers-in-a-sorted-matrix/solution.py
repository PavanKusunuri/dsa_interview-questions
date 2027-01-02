def count_negatives(grid: list[list[int]]) -> int:
    c = len(grid[0])
    total = 0
    for row in grid:
        while c and row[c - 1] < 0:
            c -= 1
        total += len(row) - c
    return total
