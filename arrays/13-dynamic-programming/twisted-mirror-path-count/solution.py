def unique_paths(grid: list[list[int]]) -> int:
    MOD = 10**9 + 7
    n = len(grid[0])
    from_above = [0] * n
    for i, row in enumerate(grid):
        from_left = 0
        for j, mirror in enumerate(row):
            down = from_above[j]
            if i == 0 and j == 0:
                right_out = down_out = 1
            elif mirror:
                right_out, down_out = down, from_left
            else:
                right_out = down_out = (from_left + down) % MOD
            if (i, j) == (len(grid) - 1, n - 1):
                return (from_left + down) % MOD
            from_left, from_above[j] = right_out, down_out
