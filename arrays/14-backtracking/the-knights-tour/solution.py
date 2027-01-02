def tour_of_knight(m, n, r, c):
    board = [[-1] * n for _ in range(m)]
    jumps = ((1, 2), (2, 1), (-1, 2), (-2, 1), (1, -2), (2, -1), (-1, -2), (-2, -1))

    def free(x, y):
        return [(x + a, y + b) for a, b in jumps if 0 <= x + a < m and 0 <= y + b < n and board[x + a][y + b] < 0]

    def visit(x, y, step):
        board[x][y] = step
        if step == m * n - 1:
            return True
        for a, b in sorted(free(x, y), key=lambda cell: len(free(*cell))):
            if visit(a, b, step + 1):
                return True
        board[x][y] = -1
        return False

    visit(r, c, 0)
    return board
