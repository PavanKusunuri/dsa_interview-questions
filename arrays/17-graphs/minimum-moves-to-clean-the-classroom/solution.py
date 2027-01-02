def min_moves(classroom: list[str], energy: int) -> int:
    m, n = len(classroom), len(classroom[0])
    litter = {}
    for r, row in enumerate(classroom):
        for c, ch in enumerate(row):
            if ch == "L":
                litter[r, c] = len(litter)
            elif ch == "S":
                start = (r, c)
    full = (1 << len(litter)) - 1
    if not full:
        return 0
    best = {(*start, 0): energy}
    level = [(*start, 0, energy)]
    moves = 0
    while level:
        moves += 1
        following = []
        for r, c, mask, power in level:
            if not power:
                continue
            for x, y in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if not (0 <= x < m and 0 <= y < n) or classroom[x][y] == "X":
                    continue
                grown = mask | (1 << litter[x, y] if (x, y) in litter else 0)
                if grown == full:
                    return moves
                left = energy if classroom[x][y] == "R" else power - 1
                if left > best.get((x, y, grown), -1):
                    best[x, y, grown] = left
                    following.append((x, y, grown, left))
        level = following
    return -1
