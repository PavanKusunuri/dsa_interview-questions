def highest_ranked_k_items(grid: list[list[int]], pricing: list[int], start: list[int], k: int) -> list[list[int]]:
    rows, cols = len(grid), len(grid[0])
    low, high = pricing
    queue = [(start[0], start[1], 0)]
    seen = {(start[0], start[1])}
    found = []
    for r, c, d in queue:
        if low <= grid[r][c] <= high:
            found.append((d, grid[r][c], r, c))
        for i, j in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= i < rows and 0 <= j < cols and grid[i][j] and (i, j) not in seen:
                seen.add((i, j))
                queue.append((i, j, d + 1))
    return [[r, c] for _, _, r, c in sorted(found)[:k]]
