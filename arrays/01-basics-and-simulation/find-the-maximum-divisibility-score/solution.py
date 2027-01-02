def max_div_score(nums: list[int], divisors: list[int]) -> int:
    return min(divisors, key=lambda d: (-sum(x % d == 0 for x in nums), d))
