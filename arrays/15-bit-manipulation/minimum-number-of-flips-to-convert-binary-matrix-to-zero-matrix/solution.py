from collections import deque

def min_flips(mat: list[list[int]]) -> int:
    rows, cols = len(mat), len(mat[0])
    start = sum(v << (r * cols + c) for r, row in enumerate(mat) for c, v in enumerate(row))
    moves = []
    for r in range(rows):
        for c in range(cols):
            mask = 0
            for i, j in ((r, c), (r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if 0 <= i < rows and 0 <= j < cols:
                    mask |= 1 << (i * cols + j)
            moves.append(mask)
    queue, seen = deque([(start, 0)]), {start}
    while queue:
        state, steps = queue.popleft()
        if not state:
            return steps
        for mask in moves:
            if state ^ mask not in seen:
                seen.add(state ^ mask)
                queue.append((state ^ mask, steps + 1))
    return -1
