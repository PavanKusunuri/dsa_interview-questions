from itertools import product
from math import inf

def maximum_value_sum(board: list[list[int]]) -> int:
    def tops(rows):
        top, result = [], []
        for row in rows:
            for c, v in enumerate(row):
                old = next((p for p in top if p[1] == c), None)
                if old:
                    if v > old[0]:
                        top.remove(old)
                    else:
                        continue
                elif len(top) == 3 and v <= top[-1][0]:
                    continue
                top = sorted([*top, (v, c)], reverse=True)[:3]
            result.append(top)
        return result

    above = tops(board)
    below = tops(board[::-1])[::-1]
    best = -inf
    for r in range(1, len(board) - 1):
        middle = sorted(((v, c) for c, v in enumerate(board[r])), reverse=True)[:3]
        for (a, i), (b, j), (c, k) in product(above[r - 1], middle, below[r + 1]):
            if i != j != k != i:
                best = max(best, a + b + c)
    return best
