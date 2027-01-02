from collections import Counter

def min_operations(nums: list[int]) -> int:
    counts = Counter(nums).values()
    return -1 if 1 in counts else sum((c + 2) // 3 for c in counts)
