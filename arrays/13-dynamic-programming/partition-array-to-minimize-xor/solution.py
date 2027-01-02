from math import inf

def min_xor(nums: list[int], k: int) -> int:
    prefix = [0]
    for x in nums:
        prefix.append(prefix[-1] ^ x)
    n = len(nums)
    best = [0] + [inf] * n
    for parts in range(1, k + 1):
        grown = [inf] * (n + 1)
        for i in range(parts, n + 1):
            low = inf
            p = prefix[i]
            for j in range(parts - 1, i):
                if best[j] < low:
                    v = p ^ prefix[j]
                    if v < best[j]:
                        v = best[j]
                    if v < low:
                        low = v
            grown[i] = low
        best = grown
    return best[n]
