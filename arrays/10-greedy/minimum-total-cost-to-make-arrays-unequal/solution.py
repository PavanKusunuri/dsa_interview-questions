from collections import Counter

def minimum_total_cost(nums1: list[int], nums2: list[int]) -> int:
    total = same = 0
    count = Counter()
    for i, (a, b) in enumerate(zip(nums1, nums2)):
        if a == b:
            total += i
            same += 1
            count[a] += 1
    if not same:
        return 0
    value, top = count.most_common(1)[0]
    extra = 2 * top - same
    for i, (a, b) in enumerate(zip(nums1, nums2)):
        if extra <= 0:
            break
        if a != b and a != value and b != value:
            total += i
            extra -= 1
    return total if extra <= 0 else -1
