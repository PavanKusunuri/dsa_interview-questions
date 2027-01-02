from collections import deque
from math import inf

def min_cost(grid: list[list[int]]) -> int:
    rows, cols = len(grid), len(grid[0])
    best = {(0, 0): 0}
    queue = deque([(0, 0, 0)])
    while queue:
        cost, r, c = queue.popleft()
        if cost > best[r, c]:
            continue
        for sign, (dr, dc) in enumerate(((0, 1), (0, -1), (1, 0), (-1, 0)), 1):
            i, j = r + dr, c + dc
            step = cost + (grid[r][c] != sign)
            if 0 <= i < rows and 0 <= j < cols and step < best.get((i, j), inf):
                best[i, j] = step
                if step == cost:
                    queue.appendleft((step, i, j))
                else:
                    queue.append((step, i, j))
    return best[rows - 1, cols - 1]
