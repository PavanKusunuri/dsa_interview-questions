def valid_tic_tac_toe(board: list[str]) -> bool:
    lines = [*board, *map("".join, zip(*board)),
             "".join(board[i][i] for i in range(3)), "".join(board[i][2 - i] for i in range(3))]
    x = sum(row.count("X") for row in board)
    o = sum(row.count("O") for row in board)
    if x - o not in (0, 1):
        return False
    if "XXX" in lines and x != o + 1:
        return False
    return not ("OOO" in lines and x != o)
