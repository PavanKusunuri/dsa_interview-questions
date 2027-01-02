from functools import cache

def minimum_moves(grid: list[list[int]]) -> int:
    spare = [(r, c) for r in range(3) for c in range(3) for _ in range(grid[r][c] - 1)]
    empty = [(r, c) for r in range(3) for c in range(3) if not grid[r][c]]

    @cache
    def best(i, used):
        if i == len(spare):
            return 0
        r, c = spare[i]
        return min(
            abs(r - x) + abs(c - y) + best(i + 1, used | 1 << j)
            for j, (x, y) in enumerate(empty)
            if not used >> j & 1
        )

    return best(0, 0)
