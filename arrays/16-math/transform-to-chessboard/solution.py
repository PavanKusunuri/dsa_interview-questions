def moves_to_chessboard(board: list[list[int]]) -> int:
    n = len(board)
    for r in range(n):
        for c in range(n):
            if board[0][0] ^ board[r][0] ^ board[0][c] ^ board[r][c]:
                return -1
    total = 0
    for line in (board[0], [row[0] for row in board]):
        ones = sum(line)
        if ones not in (n // 2, (n + 1) // 2):
            return -1
        wrong = sum(v != i % 2 for i, v in enumerate(line))  # against 0101...
        if n % 2:
            if wrong % 2:
                wrong = n - wrong
        else:
            wrong = min(wrong, n - wrong)
        total += wrong // 2
    return total
