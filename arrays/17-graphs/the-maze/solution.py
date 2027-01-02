def has_path(maze, start, destination):
    m, n = len(maze), len(maze[0])
    seen = {tuple(start)}
    stack = [tuple(start)]
    while stack:
        r, c = stack.pop()
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            a, b = r, c
            while 0 <= a + dr < m and 0 <= b + dc < n and not maze[a + dr][b + dc]:
                a, b = a + dr, b + dc
            if (a, b) not in seen:
                seen.add((a, b))
                stack.append((a, b))
    return tuple(destination) in seen
