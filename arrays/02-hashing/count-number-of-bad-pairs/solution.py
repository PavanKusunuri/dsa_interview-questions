from collections import Counter

def count_bad_pairs(nums: list[int]) -> int:
    seen = Counter()
    bad = 0
    for i, x in enumerate(nums):
        bad += i - seen[x - i]
        seen[x - i] += 1
    return bad
