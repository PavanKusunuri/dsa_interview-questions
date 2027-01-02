from collections import deque

def color_grid(n: int, m: int, sources: list[list[int]]) -> list[list[int]]:
    grid = [[0] * m for _ in range(n)]
    queue = deque()
    for r, c, colour in sorted(sources, key=lambda s: -s[2]):
        grid[r][c] = colour
        queue.append((r, c))
    while queue:
        r, c = queue.popleft()
        for a, b in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= a < n and 0 <= b < m and not grid[a][b]:
                grid[a][b] = grid[r][c]
                queue.append((a, b))
    return grid
