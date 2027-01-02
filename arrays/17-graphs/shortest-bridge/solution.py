def shortest_bridge(grid: list[list[int]]) -> int:
    n = len(grid)

    def around(r, c):
        for i, j in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= i < n and 0 <= j < n:
                yield i, j

    start = next((r, c) for r in range(n) for c in range(n) if grid[r][c])
    island, stack = {start}, [start]
    while stack:
        for i, j in around(*stack.pop()):
            if grid[i][j] and (i, j) not in island:
                island.add((i, j))
                stack.append((i, j))
    frontier, steps = list(island), 0
    while True:
        following = []
        for cell in frontier:
            for i, j in around(*cell):
                if (i, j) in island:
                    continue
                if grid[i][j]:
                    return steps
                island.add((i, j))
                following.append((i, j))
        frontier, steps = following, steps + 1
