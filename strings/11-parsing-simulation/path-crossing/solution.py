def is_path_crossing(path: str) -> bool:
    x = y = 0
    seen = {(0, 0)}
    moves = {"N": (0, 1), "S": (0, -1), "E": (1, 0), "W": (-1, 0)}
    for c in path:
        x, y = x + moves[c][0], y + moves[c][1]
        if (x, y) in seen:
            return True
        seen.add((x, y))
    return False
