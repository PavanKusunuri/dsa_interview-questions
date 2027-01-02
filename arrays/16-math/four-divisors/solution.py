from math import isqrt

def sum_four_divisors(nums: list[int]) -> int:
    total = 0
    for x in nums:
        found = set()
        for d in range(1, isqrt(x) + 1):
            if x % d == 0:
                found |= {d, x // d}
                if len(found) > 4:
                    break
        if len(found) == 4:
            total += sum(found)
    return total
