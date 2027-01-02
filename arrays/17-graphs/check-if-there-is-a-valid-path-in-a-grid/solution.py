def has_valid_path(grid: list[list[int]]) -> bool:
    rows, cols = len(grid), len(grid[0])
    left, right, up, down = (0, -1), (0, 1), (-1, 0), (1, 0)
    opens = {1: (left, right), 2: (up, down), 3: (left, down), 4: (right, down), 5: (left, up), 6: (right, up)}
    stack, seen = [(0, 0)], {(0, 0)}
    while stack:
        r, c = stack.pop()
        if (r, c) == (rows - 1, cols - 1):
            return True
        for dr, dc in opens[grid[r][c]]:
            i, j = r + dr, c + dc
            if 0 <= i < rows and 0 <= j < cols and (i, j) not in seen and (-dr, -dc) in opens[grid[i][j]]:
                seen.add((i, j))
                stack.append((i, j))
    return False
