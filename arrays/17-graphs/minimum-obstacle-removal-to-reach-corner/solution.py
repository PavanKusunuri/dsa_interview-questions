from collections import deque
from math import inf

def minimum_obstacles(grid: list[list[int]]) -> int:
    rows, cols = len(grid), len(grid[0])
    cost = [[inf] * cols for _ in range(rows)]
    cost[0][0] = 0
    queue = deque([(0, 0)])
    while queue:
        r, c = queue.popleft()
        for i, j in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= i < rows and 0 <= j < cols and cost[r][c] + grid[i][j] < cost[i][j]:
                cost[i][j] = cost[r][c] + grid[i][j]
                if grid[i][j]:
                    queue.append((i, j))
                else:
                    queue.appendleft((i, j))
    return cost[-1][-1]
