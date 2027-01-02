def find_champion(grid: list[list[int]]) -> int:
    return next(i for i, row in enumerate(grid) if sum(row) == len(grid) - 1)
