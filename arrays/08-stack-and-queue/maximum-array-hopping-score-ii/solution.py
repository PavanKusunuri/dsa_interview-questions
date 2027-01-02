from itertools import accumulate

def max_score(nums):
    return sum(accumulate(reversed(nums[1:]), max))
