from math import gcd, lcm

def max_score(nums: list[int]) -> int:
    def score(a):
        return gcd(*a) * lcm(*a) if a else 0

    return max([score(nums)] + [score(nums[:i] + nums[i + 1:]) for i in range(len(nums))])
