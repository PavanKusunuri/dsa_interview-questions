from itertools import accumulate
from math import gcd

def max_valid_splits(nums: list[int]) -> int:
    def score(a):
        ahead = list(accumulate(a, gcd))
        behind = list(accumulate(reversed(a), gcd))
        whole = ahead[-1]
        return max(0, len(a) - 1 - behind.index(whole) - ahead.index(whole))

    def drops(a):
        g, found = 0, []
        for i, x in enumerate(a):
            if gcd(g, x) != g:
                g = gcd(g, x)
                found.append(i)
        return found

    removals = set(drops(nums)) | {len(nums) - 1 - i for i in drops(nums[::-1])}
    return max(score(nums), max(score(nums[:i] + nums[i + 1:]) for i in removals))
