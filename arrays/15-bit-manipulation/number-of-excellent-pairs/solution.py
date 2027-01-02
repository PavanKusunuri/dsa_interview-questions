from collections import Counter

def count_excellent_pairs(nums: list[int], k: int) -> int:
    buckets = Counter(bin(x).count("1") for x in set(nums))
    return sum(a * b for i, a in buckets.items() for j, b in buckets.items() if i + j >= k)
