def minimum_moves(s: str) -> int:
    moves = i = 0
    while i < len(s):
        if s[i] == "X":
            moves, i = moves + 1, i + 3
        else:
            i += 1
    return moves
