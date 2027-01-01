def moves_to_stamp(stamp: str, target: str) -> list[int]:
    chars, n, m = list(target), len(target), len(stamp)
    moves, remaining, used = [], n, [False] * (n - m + 1)
    progress = True
    while remaining and progress:
        progress = False
        for i in range(n - m + 1):
            window = chars[i:i + m]
            if used[i] or not all(w == "?" or w == c for w, c in zip(window, stamp)):
                continue
            remaining -= sum(w != "?" for w in window)
            chars[i:i + m] = "?" * m
            used[i] = progress = True
            moves.append(i)
    return [] if remaining else moves[::-1]

def stamping_works(stamp: str, target: str) -> bool:
    moves = moves_to_stamp(stamp, target)
    board = ["?"] * len(target)
    for i in moves:
        board[i:i + len(stamp)] = stamp
    return bool(moves) and "".join(board) == target
