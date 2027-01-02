from collections import defaultdict

def sum_of_good_subsequences(nums: list[int]) -> int:
    MOD = 10**9 + 7
    count, total = defaultdict(int), defaultdict(int)
    for x in nums:
        ways = 1 + count.get(x - 1, 0) + count.get(x + 1, 0)
        value = x * ways + total.get(x - 1, 0) + total.get(x + 1, 0)
        count[x] = (count[x] + ways) % MOD
        total[x] = (total[x] + value) % MOD
    return sum(total.values()) % MOD
