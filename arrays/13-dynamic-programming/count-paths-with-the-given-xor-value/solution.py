def count_paths_with_xor_value(grid: list[list[int]], k: int) -> int:
    MOD = 10**9 + 7
    above = [[0] * 16 for _ in grid[0]]
    for r, row in enumerate(grid):
        left = [0] * 16
        for c, v in enumerate(row):
            here = [0] * 16
            if r == 0 and c == 0:
                here[v] = 1
            else:
                for x in range(16):
                    here[x ^ v] = (left[x] + above[c][x]) % MOD
            above[c] = left = here
    return above[-1][k]
