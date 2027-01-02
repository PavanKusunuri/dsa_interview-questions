from itertools import accumulate

def find_maximum_score(nums: list[int]) -> int:
    return sum(accumulate(nums[:-1], max))
