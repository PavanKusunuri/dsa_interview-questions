def can_make_square(grid: list[list[str]]) -> bool:
    return any(
        sum(grid[r + i][c + j] == "B" for i in (0, 1) for j in (0, 1)) != 2
        for r in (0, 1)
        for c in (0, 1)
    )
