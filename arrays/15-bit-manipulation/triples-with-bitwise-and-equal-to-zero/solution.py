from collections import Counter

def count_triplets(nums: list[int]) -> int:
    pairs = Counter(a & b for a in nums for b in nums)
    total = 0
    for x in nums:
        # every mask that shares no bit with x
        free = 0xFFFF & ~x
        mask = free
        while True:
            total += pairs.get(mask, 0)
            if not mask:
                break
            mask = (mask - 1) & free
    return total
