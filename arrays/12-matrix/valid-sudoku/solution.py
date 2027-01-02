def is_valid_sudoku(board: list[list[str]]) -> bool:
    seen = set()
    for r, row in enumerate(board):
        for c, value in enumerate(row):
            if value == ".":
                continue
            keys = {("r", r, value), ("c", c, value), ("b", r // 3, c // 3, value)}
            if keys & seen:
                return False
            seen |= keys
    return True
