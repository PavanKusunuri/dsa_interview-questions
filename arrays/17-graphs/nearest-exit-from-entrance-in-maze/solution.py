from collections import deque

def nearest_exit(maze: list[list[str]], entrance: list[int]) -> int:
    rows, cols = len(maze), len(maze[0])
    start = tuple(entrance)
    queue, seen = deque([(start, 0)]), {start}
    while queue:
        (r, c), steps = queue.popleft()
        if steps and (r in (0, rows - 1) or c in (0, cols - 1)):
            return steps
        for i, j in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= i < rows and 0 <= j < cols and maze[i][j] == "." and (i, j) not in seen:
                seen.add((i, j))
                queue.append(((i, j), steps + 1))
    return -1
