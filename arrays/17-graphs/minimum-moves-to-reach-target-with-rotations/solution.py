from collections import deque

def minimum_moves(grid: list[list[int]]) -> int:
    n = len(grid)

    def free(r, c):
        return r < n and c < n and not grid[r][c]

    start, goal = (0, 0, 0), (n - 1, n - 2, 0)  # (row, column, 0 = horizontal)
    queue, seen = deque([(start, 0)]), {start}
    while queue:
        (r, c, vertical), moves = queue.popleft()
        if (r, c, vertical) == goal:
            return moves
        following = []
        head = (r + 1, c) if vertical else (r, c + 1)
        if free(r, c + 1) and free(head[0], head[1] + 1):
            following.append((r, c + 1, vertical))
        if free(r + 1, c) and free(head[0] + 1, head[1]):
            following.append((r + 1, c, vertical))
        if vertical and free(r, c + 1) and free(r + 1, c + 1):
            following.append((r, c, 0))
        if not vertical and free(r + 1, c) and free(r + 1, c + 1):
            following.append((r, c, 1))
        for state in following:
            if state not in seen:
                seen.add(state)
                queue.append((state, moves + 1))
    return -1
