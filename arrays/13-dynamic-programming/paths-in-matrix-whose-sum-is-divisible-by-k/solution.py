def number_of_paths(grid: list[list[int]], k: int) -> int:
    MOD = 10**9 + 7
    above = [[0] * k for _ in grid[0]]
    for r, line in enumerate(grid):
        left = [0] * k
        if r == 0:
            left[0] = 1
        for c, v in enumerate(line):
            here = [0] * k
            for s in range(k):
                here[(s + v) % k] = (above[c][s] + left[s]) % MOD
            above[c] = left = here
    return above[-1][0]
