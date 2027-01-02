def update_board(board: list[list[str]], click: list[int]) -> list[list[str]]:
    rows, cols = len(board), len(board[0])
    r, c = click
    if board[r][c] == "M":
        board[r][c] = "X"
        return board
    stack = [(r, c)]
    while stack:
        r, c = stack.pop()
        if board[r][c] != "E":
            continue
        near = [(i, j) for i in range(max(r - 1, 0), min(r + 2, rows))
                for j in range(max(c - 1, 0), min(c + 2, cols))]
        mines = sum(board[i][j] == "M" for i, j in near)
        board[r][c] = str(mines) if mines else "B"
        if not mines:
            stack += near
    return board
