from math import inf

def min_array_sum(nums: list[int], k: int) -> int:
    cheapest = {0: 0}
    best = remainder = 0
    for x in nums:
        remainder = (remainder + x) % k
        best = min(best + x, cheapest.get(remainder, inf))
        cheapest[remainder] = best
    return best
