def count_partitions(nums: list[int], k: int) -> int:
    MOD = 10**9 + 7
    if sum(nums) < 2 * k:
        return 0
    ways = [1] + [0] * (k - 1)
    for x in nums:
        for s in range(k - 1, x - 1, -1):
            ways[s] = (ways[s] + ways[s - x]) % MOD
    return (pow(2, len(nums), MOD) - 2 * sum(ways)) % MOD
