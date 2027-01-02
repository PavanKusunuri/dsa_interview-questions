from itertools import permutations

def minimum_operations_to_write_y(grid: list[list[int]]) -> int:
    n = len(grid)
    inside, outside = [0] * 3, [0] * 3
    for r, row in enumerate(grid):
        for c, v in enumerate(row):
            arm = r <= n // 2 and (c == r or c == n - 1 - r)
            stem = r > n // 2 and c == n // 2
            (inside if arm or stem else outside)[v] += 1
    return n * n - max(inside[a] + outside[b] for a, b in permutations(range(3), 2))
