def escape_ghosts(ghosts: list[list[int]], target: list[int]) -> bool:
    x, y = target
    mine = abs(x) + abs(y)
    return all(abs(a - x) + abs(b - y) > mine for a, b in ghosts)
