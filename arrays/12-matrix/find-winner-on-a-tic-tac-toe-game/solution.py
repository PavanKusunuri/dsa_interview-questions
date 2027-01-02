def tictactoe(moves: list[list[int]]) -> str:
    lines = [0] * 8
    for turn, (r, c) in enumerate(moves):
        mark = 1 if turn % 2 == 0 else -1
        touched = [r, 3 + c] + ([6] if r == c else []) + ([7] if r + c == 2 else [])
        for line in touched:
            lines[line] += mark
            if abs(lines[line]) == 3:
                return "A" if mark == 1 else "B"
    return "Draw" if len(moves) == 9 else "Pending"
