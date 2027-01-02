def count_special_subsequences(nums: list[int]) -> int:
    MOD = 10**9 + 7
    ways = [0, 0, 0]
    for x in nums:
        previous = ways[x - 1] if x else 1
        ways[x] = (2 * ways[x] + previous) % MOD
    return ways[2]
