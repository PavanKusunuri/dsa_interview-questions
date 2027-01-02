from math import gcd, lcm

def max_length(nums: list[int]) -> int:
    best = 0
    for i in range(len(nums)):
        product, low, high = 1, 0, 1
        for j in range(i, len(nums)):
            product *= nums[j]
            low = gcd(low, nums[j])
            high = lcm(high, nums[j])
            if product > 2520 * 10:
                break
            if product == low * high:
                best = max(best, j - i + 1)
    return best
