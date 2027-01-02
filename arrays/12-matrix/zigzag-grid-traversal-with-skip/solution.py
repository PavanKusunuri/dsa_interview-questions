def zigzag_traversal(grid: list[list[int]]) -> list[int]:
    return [v for r, row in enumerate(grid) for v in (row[::-1] if r % 2 else row)][::2]
