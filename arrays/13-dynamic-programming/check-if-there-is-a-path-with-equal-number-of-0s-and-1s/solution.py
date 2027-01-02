from math import inf

def is_there_a_path(grid):
    length = len(grid) + len(grid[0]) - 1
    if length % 2:
        return False
    low = [inf] * len(grid[0])
    high = [-inf] * len(grid[0])
    for r, row in enumerate(grid):
        for c, v in enumerate(row):
            if r == 0 and c == 0:
                low[c] = high[c] = v
            else:
                low[c] = min(low[c], low[c - 1] if c else inf) + v
                high[c] = max(high[c], high[c - 1] if c else -inf) + v
    return low[-1] <= length // 2 <= high[-1]
