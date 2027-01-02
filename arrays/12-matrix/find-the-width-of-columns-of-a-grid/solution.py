def find_column_width(grid: list[list[int]]) -> list[int]:
    return [max(len(str(x)) for x in column) for column in zip(*grid)]
