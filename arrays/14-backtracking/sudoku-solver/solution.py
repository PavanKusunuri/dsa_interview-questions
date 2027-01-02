def solve_sudoku(board: list[list[str]]) -> None:
    rows, cols, boxes = [0] * 9, [0] * 9, [0] * 9
    empty = set()
    for r in range(9):
        for c in range(9):
            if board[r][c] == ".":
                empty.add((r, c))
            else:
                bit = 1 << int(board[r][c])
                rows[r] |= bit
                cols[c] |= bit
                boxes[r // 3 * 3 + c // 3] |= bit

    def free(cell):
        r, c = cell
        return 0x3FE & ~(rows[r] | cols[c] | boxes[r // 3 * 3 + c // 3])

    def solve():
        if not empty:
            return True
        cell = min(empty, key=lambda p: bin(free(p)).count("1"))
        r, c = cell
        b = r // 3 * 3 + c // 3
        empty.remove(cell)
        options = free(cell)
        while options:
            bit = options & -options
            options -= bit
            rows[r] |= bit
            cols[c] |= bit
            boxes[b] |= bit
            board[r][c] = str(bit.bit_length() - 1)
            if solve():
                return True
            rows[r] ^= bit
            cols[c] ^= bit
            boxes[b] ^= bit
        board[r][c] = "."
        empty.add(cell)
        return False

    solve()
