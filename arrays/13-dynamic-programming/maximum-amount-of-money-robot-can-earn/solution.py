from math import inf

def maximum_amount(coins: list[list[int]]) -> int:
    above = [None] * len(coins[0])
    for r, row in enumerate(coins):
        left = None
        for c, v in enumerate(row):
            if r == 0 and c == 0:
                before = [0, -inf, -inf]
            elif left is None:
                before = above[c]
            elif above[c] is None:
                before = left
            else:
                before = list(map(max, left, above[c]))
            here = [before[0] + v, before[1] + v, before[2] + v]
            if v < 0:
                here[1] = max(here[1], before[0])
                here[2] = max(here[2], before[1])
            above[c] = left = here
    return max(above[-1])
