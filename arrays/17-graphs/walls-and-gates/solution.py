from collections import deque

def walls_and_gates(rooms):
    EMPTY = 2147483647
    queue = deque((r, c) for r, row in enumerate(rooms) for c, v in enumerate(row) if v == 0)
    while queue:
        r, c = queue.popleft()
        for a, b in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= a < len(rooms) and 0 <= b < len(rooms[0]) and rooms[a][b] == EMPTY:
                rooms[a][b] = rooms[r][c] + 1
                queue.append((a, b))
