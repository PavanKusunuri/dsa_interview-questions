from itertools import pairwise

def triangular_sum(nums: list[int]) -> int:
    row = nums[:]
    while len(row) > 1:
        row = [(a + b) % 10 for a, b in pairwise(row)]
    return row[0]
