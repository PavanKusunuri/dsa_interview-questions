def count_combinations(pieces: list[str], positions: list[list[int]]) -> int:
    straight = [(1, 0), (-1, 0), (0, 1), (0, -1)]
    diagonal = [(1, 1), (1, -1), (-1, 1), (-1, -1)]
    directions = {"rook": straight, "bishop": diagonal, "queen": straight + diagonal}
    options = []
    for piece, (r, c) in zip(pieces, positions):
        moves = [(r, c, 0, 0, 0)]
        for dr, dc in directions[piece]:
            for d in range(1, 8):
                if 1 <= r + dr * d <= 8 and 1 <= c + dc * d <= 8:
                    moves.append((r, c, dr, dc, d))
        options.append(moves)

    def clash(a: tuple, b: tuple) -> bool:
        for t in range(max(a[4], b[4]) + 1):
            x, y = min(t, a[4]), min(t, b[4])
            if a[0] + a[2] * x == b[0] + b[2] * y and a[1] + a[3] * x == b[1] + b[3] * y:
                return True
        return False

    chosen: list[tuple] = []

    def place(i: int) -> int:
        if i == len(options):
            return 1
        total = 0
        for move in options[i]:
            if not any(clash(move, other) for other in chosen):
                chosen.append(move)
                total += place(i + 1)
                chosen.pop()
        return total

    return place(0)
