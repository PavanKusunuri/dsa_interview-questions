def shortest_path(grid: list[list[int]], k: int) -> int:
    rows, cols = len(grid), len(grid[0])
    if k >= rows + cols - 2:
        return rows + cols - 2
    left = {(0, 0): k}
    frontier, steps = [(0, 0, k)], 0
    while frontier:
        following = []
        for r, c, spare in frontier:
            if r == rows - 1 and c == cols - 1:
                return steps
            for i, j in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if not (0 <= i < rows and 0 <= j < cols):
                    continue
                rest = spare - grid[i][j]
                if rest > left.get((i, j), -1):
                    left[i, j] = rest
                    following.append((i, j, rest))
        frontier, steps = following, steps + 1
    return -1
