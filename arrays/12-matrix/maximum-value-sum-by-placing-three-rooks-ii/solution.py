from heapq import nlargest
from math import inf

def maximum_value_sum(board: list[list[int]]) -> int:
    def tops(rows):
        best = [-inf] * len(board[0])
        top, result = [], []
        for row in rows:
            best = list(map(max, best, row))
            top = nlargest(3, ((v, c) for c, v in enumerate(best)))
            result.append(top)
        return result

    above = tops(board)
    below = tops(board[::-1])[::-1]
    answer = -inf
    for r in range(1, len(board) - 1):
        for (b, j) in nlargest(3, ((v, c) for c, v in enumerate(board[r]))):
            for a, i in above[r - 1]:
                if i == j:
                    continue
                for c, k in below[r + 1]:
                    if k != i and k != j and a + b + c > answer:
                        answer = a + b + c
    return answer
