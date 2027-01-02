from collections import deque
from math import inf

def maximum_minutes(grid: list[list[int]]) -> int:
    rows, cols = len(grid), len(grid[0])

    def neighbours(r, c):
        for i, j in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= i < rows and 0 <= j < cols and grid[i][j] != 2:
                yield i, j

    queue = deque((r, c) for r in range(rows) for c in range(cols) if grid[r][c] == 1)
    fire = [[0 if v == 1 else inf for v in row] for row in grid]
    while queue:
        r, c = queue.popleft()
        for i, j in neighbours(r, c):
            if fire[i][j] == inf:
                fire[i][j] = fire[r][c] + 1
                queue.append((i, j))

    def safe(wait):
        if wait >= fire[0][0]:
            return False
        walk, seen = deque([(0, 0, wait)]), {(0, 0)}
        while walk:
            r, c, t = walk.popleft()
            for i, j in neighbours(r, c):
                if (i, j) == (rows - 1, cols - 1):
                    if t + 1 <= fire[i][j]:
                        return True
                elif (i, j) not in seen and t + 1 < fire[i][j]:
                    seen.add((i, j))
                    walk.append((i, j, t + 1))
        return False

    low, high = -1, rows * cols
    if safe(high):
        return 10**9
    while low < high:
        mid = (low + high + 1) // 2
        if safe(mid):
            low = mid
        else:
            high = mid - 1
    return low
