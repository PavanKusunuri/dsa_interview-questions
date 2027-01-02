from collections import deque

def shortest_path_all_keys(grid: list[str]) -> int:
    rows, cols = len(grid), len(grid[0])
    want = 0
    for r, row in enumerate(grid):
        for c, ch in enumerate(row):
            if ch == "@":
                start = (r, c, 0)
            elif ch.islower():
                want |= 1 << (ord(ch) - ord("a"))
    queue, seen = deque([(start, 0)]), {start}
    while queue:
        (r, c, keys), steps = queue.popleft()
        if keys == want:
            return steps
        for i, j in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if not (0 <= i < rows and 0 <= j < cols) or grid[i][j] == "#":
                continue
            ch, held = grid[i][j], keys
            if ch.isupper() and not keys >> (ord(ch) - ord("A")) & 1:
                continue
            if ch.islower():
                held |= 1 << (ord(ch) - ord("a"))
            if (i, j, held) not in seen:
                seen.add((i, j, held))
                queue.append(((i, j, held), steps + 1))
    return -1
