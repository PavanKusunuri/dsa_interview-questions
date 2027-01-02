def candy_crush(board):
    m, n = len(board), len(board[0])
    while True:
        crush = set()
        for r in range(m):
            for c in range(n):
                v = board[r][c]
                if not v:
                    continue
                if c + 2 < n and board[r][c + 1] == v == board[r][c + 2]:
                    crush |= {(r, c), (r, c + 1), (r, c + 2)}
                if r + 2 < m and board[r + 1][c] == v == board[r + 2][c]:
                    crush |= {(r, c), (r + 1, c), (r + 2, c)}
        if not crush:
            return board
        for r, c in crush:
            board[r][c] = 0
        for c in range(n):
            stay = [board[r][c] for r in range(m) if board[r][c]]
            for r, v in enumerate([0] * (m - len(stay)) + stay):
                board[r][c] = v
