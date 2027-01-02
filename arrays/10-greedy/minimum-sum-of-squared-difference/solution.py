from collections import Counter

def min_sum_square_diff(nums1: list[int], nums2: list[int], k1: int, k2: int) -> int:
    count = Counter(abs(a - b) for a, b in zip(nums1, nums2))
    budget = k1 + k2
    for d in range(max(count), 0, -1):
        moved = min(budget, count[d])
        count[d] -= moved
        count[d - 1] += moved
        budget -= moved
        if not budget:
            break
    return sum(d * d * c for d, c in count.items())
