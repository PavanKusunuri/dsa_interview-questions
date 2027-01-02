from itertools import product

def check_move(board: list[list[str]], r_move: int, c_move: int, color: str) -> bool:
    for dr, dc in product((-1, 0, 1), repeat=2):
        if not dr and not dc:
            continue
        r, c, length = r_move + dr, c_move + dc, 1
        while 0 <= r < 8 and 0 <= c < 8 and board[r][c] not in (".", color):
            r, c, length = r + dr, c + dc, length + 1
        if length > 1 and 0 <= r < 8 and 0 <= c < 8 and board[r][c] == color:
            return True
    return False
