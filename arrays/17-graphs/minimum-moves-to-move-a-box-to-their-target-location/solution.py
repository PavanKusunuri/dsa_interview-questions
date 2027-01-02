from collections import deque
from math import inf

def min_push_box(grid: list[list[str]]) -> int:
    rows, cols = len(grid), len(grid[0])
    at = {grid[r][c]: (r, c) for r in range(rows) for c in range(cols)}
    start = (at["B"], at["S"])
    queue = deque([(0, start)])
    best = {start: 0}
    while queue:
        pushes, (box, player) = queue.popleft()
        if box == at["T"]:
            return pushes
        if pushes > best[box, player]:
            continue
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            r, c = player[0] + dr, player[1] + dc
            if not (0 <= r < rows and 0 <= c < cols) or grid[r][c] == "#":
                continue
            moved, cost = box, 0
            if (r, c) == box:
                x, y = r + dr, c + dc
                if not (0 <= x < rows and 0 <= y < cols) or grid[x][y] == "#":
                    continue
                moved, cost = (x, y), 1
            state = (moved, (r, c))
            if pushes + cost < best.get(state, inf):
                best[state] = pushes + cost
                if cost:
                    queue.append((pushes + 1, state))
                else:
                    queue.appendleft((pushes, state))
    return -1
