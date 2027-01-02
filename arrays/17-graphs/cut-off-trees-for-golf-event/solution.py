from collections import deque

def cut_off_tree(forest: list[list[int]]) -> int:
    rows, cols = len(forest), len(forest[0])

    def walk(start, goal):
        queue = deque([(start, 0)])
        seen = {start}
        while queue:
            (r, c), steps = queue.popleft()
            if (r, c) == goal:
                return steps
            for i, j in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if 0 <= i < rows and 0 <= j < cols and forest[i][j] and (i, j) not in seen:
                    seen.add((i, j))
                    queue.append(((i, j), steps + 1))
        return -1

    at, total = (0, 0), 0
    for _, r, c in sorted((h, r, c) for r, row in enumerate(forest) for c, h in enumerate(row) if h > 1):
        steps = walk(at, (r, c))
        if steps < 0:
            return -1
        total += steps
        at = (r, c)
    return total
