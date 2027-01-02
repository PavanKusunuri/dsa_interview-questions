def is_possible_to_cut_path(grid: list[list[int]]) -> bool:
    rows, cols = len(grid), len(grid[0])
    if rows * cols == 1:
        return False
    open_cells = [row[:] for row in grid]

    def walk():
        stack = [(0, 0)]
        while stack:
            r, c = stack[-1]
            for x, y in ((r + 1, c), (r, c + 1)):
                if (x, y) == (rows - 1, cols - 1):
                    for a, b in stack[1:]:
                        open_cells[a][b] = 0
                    return True
                if x < rows and y < cols and open_cells[x][y]:
                    stack.append((x, y))
                    break
            else:
                open_cells[r][c] = 0  # dead end
                stack.pop()
        return False

    return not (walk() and walk())
