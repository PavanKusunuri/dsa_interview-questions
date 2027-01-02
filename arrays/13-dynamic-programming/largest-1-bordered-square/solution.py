def largest1_bordered_square(grid: list[list[int]]) -> int:
    rows, cols = len(grid), len(grid[0])
    left = [[0] * cols for _ in range(rows)]
    up = [[0] * cols for _ in range(rows)]
    best = 0
    for r in range(rows):
        for c in range(cols):
            if not grid[r][c]:
                continue
            left[r][c] = 1 + (left[r][c - 1] if c else 0)
            up[r][c] = 1 + (up[r - 1][c] if r else 0)
            for s in range(min(left[r][c], up[r][c]), best, -1):
                if left[r - s + 1][c] >= s and up[r][c - s + 1] >= s:
                    best = s
                    break
    return best * best
