from collections import Counter

def number_of_pairs(nums1: list[int], nums2: list[int], k: int) -> int:
    count = Counter(a // k for a in nums1 if a % k == 0)
    if not count:
        return 0
    top = max(count)
    return sum(times * sum(count[x] for x in range(b, top + 1, b)) for b, times in Counter(nums2).items())
