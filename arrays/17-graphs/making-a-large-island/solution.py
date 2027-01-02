def largest_island(grid: list[list[int]]) -> int:
    n = len(grid)

    def around(r, c):
        for i, j in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= i < n and 0 <= j < n:
                yield i, j

    sizes, label = {0: 0}, 2
    for r in range(n):
        for c in range(n):
            if grid[r][c] != 1:
                continue
            grid[r][c] = label
            stack, size = [(r, c)], 0
            while stack:
                size += 1
                for i, j in around(*stack.pop()):
                    if grid[i][j] == 1:
                        grid[i][j] = label
                        stack.append((i, j))
            sizes[label] = size
            label += 1
    best = max(sizes.values())
    for r in range(n):
        for c in range(n):
            if not grid[r][c]:
                best = max(best, 1 + sum(sizes[k] for k in {grid[i][j] for i, j in around(r, c)}))
    return best
