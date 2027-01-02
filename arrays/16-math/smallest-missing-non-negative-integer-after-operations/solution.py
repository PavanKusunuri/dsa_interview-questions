from collections import Counter

def find_smallest_integer(nums: list[int], value: int) -> int:
    left = Counter(x % value for x in nums)
    mex = 0
    while left[mex % value]:
        left[mex % value] -= 1
        mex += 1
    return mex
