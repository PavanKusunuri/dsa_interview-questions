def color_border(grid: list[list[int]], row: int, col: int, color: int) -> list[list[int]]:
    rows, cols = len(grid), len(grid[0])
    old = grid[row][col]
    region, stack, border = {(row, col)}, [(row, col)], []
    while stack:
        r, c = stack.pop()
        inside = 0
        for i, j in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= i < rows and 0 <= j < cols and grid[i][j] == old:
                inside += 1
                if (i, j) not in region:
                    region.add((i, j))
                    stack.append((i, j))
        if inside < 4:
            border.append((r, c))
    for r, c in border:
        grid[r][c] = color
    return grid
