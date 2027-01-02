from collections import Counter

def find_pairs(nums: list[int], k: int) -> int:
    count = Counter(nums)
    if k == 0:
        return sum(c > 1 for c in count.values())
    return sum(x + k in count for x in count)
