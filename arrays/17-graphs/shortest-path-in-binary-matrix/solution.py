from collections import deque

def shortest_path_binary_matrix(grid: list[list[int]]) -> int:
    n = len(grid)
    if grid[0][0] or grid[-1][-1]:
        return -1
    queue = deque([(0, 0, 1)])
    seen = {(0, 0)}
    while queue:
        r, c, length = queue.popleft()
        if r == c == n - 1:
            return length
        for i in range(max(r - 1, 0), min(r + 2, n)):
            for j in range(max(c - 1, 0), min(c + 2, n)):
                if not grid[i][j] and (i, j) not in seen:
                    seen.add((i, j))
                    queue.append((i, j, length + 1))
    return -1
