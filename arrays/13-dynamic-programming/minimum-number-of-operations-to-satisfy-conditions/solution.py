from collections import Counter

def minimum_operations(grid: list[list[int]]) -> int:
    rows = len(grid)
    best = [0] * 10
    for column in zip(*grid):
        count = Counter(column)
        best = [rows - count[v] + min(best[:v] + best[v + 1:]) for v in range(10)]
    return min(best)
