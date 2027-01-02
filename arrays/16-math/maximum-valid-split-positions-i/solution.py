from itertools import accumulate

from math import gcd

def max_valid_splits(nums: list[int]) -> int:
    def score(a):
        ahead = list(accumulate(a, gcd))
        behind = list(accumulate(reversed(a), gcd))
        whole = ahead[-1]
        return max(0, len(a) - 1 - behind.index(whole) - ahead.index(whole))

    return max(score(nums), max(score(nums[:i] + nums[i + 1:]) for i in range(len(nums))))
