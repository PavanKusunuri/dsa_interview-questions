from itertools import accumulate, pairwise

def count_of_pairs(nums: list[int]) -> int:
    ways = [1] * (nums[0] + 1)
    for previous, x in pairwise(nums):
        rise = max(0, x - previous)
        prefix = [0, *accumulate(ways)]
        ways = [prefix[min(v - rise, previous) + 1] % (10**9 + 7) if v >= rise else 0 for v in range(x + 1)]
    return sum(ways) % (10**9 + 7)
