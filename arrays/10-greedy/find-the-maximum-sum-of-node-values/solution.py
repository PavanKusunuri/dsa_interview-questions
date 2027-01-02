from math import inf

def maximum_value_sum(nums: list[int], k: int, edges: list[list[int]]) -> int:
    total = flipped = 0
    closest = inf
    for x in nums:
        y = x ^ k
        total += max(x, y)
        flipped += y > x
        closest = min(closest, abs(x - y))
    return total - closest if flipped % 2 else total
