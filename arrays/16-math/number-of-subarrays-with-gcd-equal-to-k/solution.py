from math import gcd

def subarray_gcd(nums: list[int], k: int) -> int:
    total = 0
    for i in range(len(nums)):
        g = 0
        for x in nums[i:]:
            g = gcd(g, x)
            if g % k:
                break
            total += g == k
    return total
