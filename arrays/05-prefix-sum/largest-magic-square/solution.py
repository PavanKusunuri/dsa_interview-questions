from itertools import accumulate

def largest_magic_square(grid: list[list[int]]) -> int:
    rows, cols = len(grid), len(grid[0])
    row = [[0, *accumulate(r)] for r in grid]
    col = [[0, *accumulate(c)] for c in zip(*grid)]

    def magic(r, c, k):
        want = sum(grid[r + i][c + i] for i in range(k))
        if sum(grid[r + i][c + k - 1 - i] for i in range(k)) != want:
            return False
        return (all(row[r + i][c + k] - row[r + i][c] == want for i in range(k))
                and all(col[c + i][r + k] - col[c + i][r] == want for i in range(k)))

    for k in range(min(rows, cols), 1, -1):
        if any(magic(r, c, k) for r in range(rows - k + 1) for c in range(cols - k + 1)):
            return k
    return 1
