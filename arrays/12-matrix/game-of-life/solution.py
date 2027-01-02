def game_of_life(board: list[list[int]]) -> None:
    rows, cols = len(board), len(board[0])
    for r in range(rows):
        for c in range(cols):
            live = sum(board[x][y] & 1
                       for x in range(max(r - 1, 0), min(r + 2, rows))
                       for y in range(max(c - 1, 0), min(c + 2, cols))) - (board[r][c] & 1)
            if live == 3 or (live == 2 and board[r][c] & 1):
                board[r][c] |= 2
    for row in board:
        row[:] = [v >> 1 for v in row]
