from itertools import product

def queens_attackthe_king(queens: list[list[int]], king: list[int]) -> list[list[int]]:
    have = set(map(tuple, queens))
    result = []
    for dr, dc in product((-1, 0, 1), repeat=2):
        if not dr and not dc:
            continue
        r, c = king
        while 0 <= r < 8 and 0 <= c < 8:
            r, c = r + dr, c + dc
            if (r, c) in have:
                result.append([r, c])
                break
    return result
