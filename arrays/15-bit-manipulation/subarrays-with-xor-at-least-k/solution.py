from collections import Counter

def count_xor_subarrays(nums, k):
    levels = [b for b in range(31) if not k >> b & 1]
    seen = [Counter() for _ in range(31)]
    exact = Counter()
    total = prefix = 0

    def record(p):
        exact[p] += 1
        for b in levels:
            seen[b][p >> b] += 1

    record(0)
    for x in nums:
        prefix ^= x
        total += exact[prefix ^ k]
        total += sum(seen[b][(prefix >> b) ^ (k >> b) ^ 1] for b in levels)
        record(prefix)
    return total
