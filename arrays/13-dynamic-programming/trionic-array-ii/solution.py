from itertools import pairwise
from math import inf

def max_sum_trionic(nums: list[int]) -> int:
    up = down = again = best = -inf
    for a, b in pairwise(nums):
        if b > a:
            up, down, again = max(up, a) + b, -inf, max(again, down) + b
        elif b < a:
            up, down, again = -inf, max(down, up) + b, -inf
        else:
            up = down = again = -inf
        best = max(best, again)
    return best
