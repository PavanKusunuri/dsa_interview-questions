def num_rook_captures(board: list[list[str]]) -> int:
    r, c = next((r, c) for r in range(8) for c in range(8) if board[r][c] == "R")
    total = 0
    for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        i, j = r + dr, c + dc
        # row lengths are checked because one of LeetCode's own examples has a short row
        while 0 <= i < 8 and 0 <= j < len(board[i]) and board[i][j] == ".":
            i, j = i + dr, j + dc
        total += 0 <= i < 8 and 0 <= j < len(board[i]) and board[i][j] == "p"
    return total
