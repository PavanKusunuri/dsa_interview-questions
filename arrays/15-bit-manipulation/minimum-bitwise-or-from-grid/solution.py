def minimum_or(grid: list[list[int]]) -> int:
    allowed = (1 << 17) - 1
    for bit in range(16, -1, -1):
        trial = allowed ^ 1 << bit
        if all(any(x | trial == trial for x in row) for row in grid):
            allowed = trial
    return allowed
