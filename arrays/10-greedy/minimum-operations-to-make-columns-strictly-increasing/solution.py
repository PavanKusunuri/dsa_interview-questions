def minimum_operations(grid: list[list[int]]) -> int:
    total = 0
    for column in zip(*grid):
        last = -1
        for x in column:
            last = max(x, last + 1)
            total += last - x
    return total
