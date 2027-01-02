def delete_greatest_value(grid: list[list[int]]) -> int:
    return sum(map(max, zip(*(sorted(row) for row in grid))))
