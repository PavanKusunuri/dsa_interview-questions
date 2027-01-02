def max_distance(grid: list[list[int]]) -> int:
    n = len(grid)
    frontier = [(r, c) for r in range(n) for c in range(n) if grid[r][c]]
    if not frontier or len(frontier) == n * n:
        return -1
    seen = set(frontier)
    steps = -1
    while frontier:
        steps += 1
        following = []
        for r, c in frontier:
            for i, j in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if 0 <= i < n and 0 <= j < n and (i, j) not in seen:
                    seen.add((i, j))
                    following.append((i, j))
        frontier = following
    return steps
