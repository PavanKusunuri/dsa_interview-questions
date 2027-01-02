def solve(board: list[list[str]]) -> None:
    rows, cols = len(board), len(board[0])
    stack = [(r, c) for r in range(rows) for c in range(cols)
             if r in (0, rows - 1) or c in (0, cols - 1)]
    while stack:
        r, c = stack.pop()
        if 0 <= r < rows and 0 <= c < cols and board[r][c] == "O":
            board[r][c] = "S"
            stack += [(r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)]
    for row in board:
        row[:] = ["O" if v == "S" else "X" for v in row]
