def count_battleships(board: list[list[str]]) -> int:
    return sum(
        v == "X" and (r == 0 or board[r - 1][c] != "X") and (c == 0 or row[c - 1] != "X")
        for r, row in enumerate(board)
        for c, v in enumerate(row)
    )
