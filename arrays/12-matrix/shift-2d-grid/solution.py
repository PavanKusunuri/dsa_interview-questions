def shift_grid(grid: list[list[int]], k: int) -> list[list[int]]:
    n = len(grid[0])
    flat = [v for row in grid for v in row]
    k %= len(flat)
    flat = flat[-k:] + flat[:-k] if k else flat
    return [flat[i:i + n] for i in range(0, len(flat), n)]
