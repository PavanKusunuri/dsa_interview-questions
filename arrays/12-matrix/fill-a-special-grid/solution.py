def special_grid(n: int) -> list[list[int]]:
    grid = [[0]]
    for level in range(n):
        size = 4**level
        top = [[v + 3 * size for v in row] + row for row in grid]
        bottom = [[v + 2 * size for v in row] + [v + size for v in row] for row in grid]
        grid = top + bottom
    return grid
