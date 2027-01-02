from collections import Counter

def get_sum(nums):
    MOD = 10**9 + 7
    total = -sum(nums)
    for step in (1, -1):
        count, ending = Counter(), Counter()
        for x in nums:
            ways = count[x - step] + 1
            value = (ending[x - step] + x * ways) % MOD
            count[x] += ways
            ending[x] += value
            total += value
    return total % MOD
