from collections import defaultdict, deque
from math import inf

def min_moves(matrix: list[str]) -> int:
    m, n = len(matrix), len(matrix[0])
    portals = defaultdict(list)
    for r, row in enumerate(matrix):
        for c, ch in enumerate(row):
            if ch.isalpha():
                portals[ch].append((r, c))
    distance = [[inf] * n for _ in range(m)]
    distance[0][0] = 0
    queue = deque([(0, 0, 0)])
    while queue:
        d, r, c = queue.popleft()
        if d > distance[r][c]:
            continue
        if (r, c) == (m - 1, n - 1):
            return d
        for x, y in portals.pop(matrix[r][c], ()):
            if d < distance[x][y]:
                distance[x][y] = d
                queue.appendleft((d, x, y))
        for x, y in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= x < m and 0 <= y < n and matrix[x][y] != "#" and d + 1 < distance[x][y]:
                distance[x][y] = d + 1
                queue.append((d + 1, x, y))
    return -1
