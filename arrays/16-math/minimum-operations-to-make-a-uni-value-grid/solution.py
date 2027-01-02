def min_operations(grid: list[list[int]], x: int) -> int:
    values = sorted(v for row in grid for v in row)
    if any((v - values[0]) % x for v in values):
        return -1
    median = values[len(values) // 2]
    return sum(abs(v - median) for v in values) // x
