from collections import Counter

def min_operations(nums1: list[int], nums2: list[int]) -> int:
    high, low = (nums1, nums2) if sum(nums1) >= sum(nums2) else (nums2, nums1)
    gap = sum(high) - sum(low)
    gains = Counter([x - 1 for x in high] + [6 - x for x in low])
    moves = 0
    for g in range(5, 0, -1):
        use = min(gains[g], (gap + g - 1) // g)
        moves += use
        gap -= use * g
        if gap <= 0:
            return moves
    return -1
