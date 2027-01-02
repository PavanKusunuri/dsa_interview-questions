from collections import defaultdict

def longest_equal_subarray(nums: list[int], k: int) -> int:
    spots = defaultdict(list)
    for i, x in enumerate(nums):
        spots[x].append(i)
    best = 0
    for p in spots.values():
        left = 0
        for right in range(len(p)):
            while p[right] - p[left] - (right - left) > k:
                left += 1
            best = max(best, right - left + 1)
    return best
