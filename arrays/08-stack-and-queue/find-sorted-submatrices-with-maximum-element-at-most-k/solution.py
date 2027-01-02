def count_submatrices(grid, k):
    m, n = len(grid), len(grid[0])
    width = [[0] * n for _ in range(m)]
    for r, row in enumerate(grid):
        for c, x in enumerate(row):
            if x <= k:
                width[r][c] = width[r][c - 1] + 1 if c and width[r][c - 1] and row[c - 1] >= x else 1
    total = 0
    for c in range(n):
        stack = []
        running = 0
        for r in range(m):
            w, rows = width[r][c], 1
            while stack and stack[-1][0] >= w:
                other, times = stack.pop()
                running -= other * times
                rows += times
            stack.append((w, rows))
            running += w * rows
            total += running
    return total
