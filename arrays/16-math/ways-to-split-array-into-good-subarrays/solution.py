from itertools import pairwise

def number_of_good_subarray_splits(nums: list[int]) -> int:
    ones = [i for i, x in enumerate(nums) if x]
    if not ones:
        return 0
    ways = 1
    for a, b in pairwise(ones):
        ways = ways * (b - a) % (10**9 + 7)
    return ways
