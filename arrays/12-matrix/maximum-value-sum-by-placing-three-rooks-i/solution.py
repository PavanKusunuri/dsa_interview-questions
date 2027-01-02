from heapq import nlargest
from itertools import product
from math import inf

def maximum_value_sum(board: list[list[int]]) -> int:
    def tops(rows):
        # the best three columns, using each column's largest value so far
        best = [-inf] * len(board[0])
        result = []
        for row in rows:
            best = list(map(max, best, row))
            result.append(nlargest(3, ((v, c) for c, v in enumerate(best))))
        return result

    above = tops(board)
    below = tops(board[::-1])[::-1]
    best = -inf
    for r in range(1, len(board) - 1):
        middle = nlargest(3, ((v, c) for c, v in enumerate(board[r])))
        for (a, i), (b, j), (c, k) in product(above[r - 1], middle, below[r + 1]):
            if i != j != k != i:
                best = max(best, a + b + c)
    return best
