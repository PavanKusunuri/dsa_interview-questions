def can_partition_grid(grid: list[list[int]]) -> bool:
    total = sum(map(sum, grid))
    for lines in (grid, list(zip(*grid))):
        running = 0
        for line in lines[:-1]:
            running += sum(line)
            if 2 * running == total:
                return True
    return False
