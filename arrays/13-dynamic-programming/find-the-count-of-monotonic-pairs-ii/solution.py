from itertools import accumulate, pairwise

def count_of_pairs(nums: list[int]) -> int:
    MOD = 10**9 + 7
    ways = [1] * (nums[0] + 1)
    for previous, x in pairwise(nums):
        rise = max(0, x - previous)
        prefix = list(accumulate(ways))
        top = len(prefix) - 1
        ways = [prefix[min(v - rise, top)] % MOD if v >= rise else 0 for v in range(x + 1)]
    return sum(ways) % MOD
