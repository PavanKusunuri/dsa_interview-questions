from collections import Counter
from functools import reduce

def duplicate_numbers_x_o_r(nums: list[int]) -> int:
    return reduce(lambda a, b: a ^ b, (x for x, c in Counter(nums).items() if c == 2), 0)
