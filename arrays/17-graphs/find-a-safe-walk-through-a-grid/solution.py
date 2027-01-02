from collections import deque
from math import inf

def find_safe_walk(grid: list[list[int]], health: int) -> bool:
    m, n = len(grid), len(grid[0])
    cost = [[inf] * n for _ in range(m)]
    cost[0][0] = grid[0][0]
    queue = deque([(0, 0)])
    while queue:
        r, c = queue.popleft()
        for x, y in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= x < m and 0 <= y < n and cost[r][c] + grid[x][y] < cost[x][y]:
                cost[x][y] = cost[r][c] + grid[x][y]
                if grid[x][y]:
                    queue.append((x, y))
                else:
                    queue.appendleft((x, y))
    return cost[-1][-1] < health
