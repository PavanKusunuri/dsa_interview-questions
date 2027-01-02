from math import gcd

def gcd_sum(nums: list[int]) -> int:
    top, found = 0, []
    for x in nums:
        top = max(top, x)
        found.append(gcd(x, top))
    found.sort()
    return sum(gcd(found[i], found[-1 - i]) for i in range(len(found) // 2))
