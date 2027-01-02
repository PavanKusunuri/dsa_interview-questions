def min_cost(grid: list[list[int]]) -> int:
    row = [set() for _ in grid[0]]
    for i, values in enumerate(grid):
        left = set()
        for j, v in enumerate(values):
            reachable = row[j] | left if i or j else {0}
            row[j] = left = {x ^ v for x in reachable}
    return min(row[-1])
