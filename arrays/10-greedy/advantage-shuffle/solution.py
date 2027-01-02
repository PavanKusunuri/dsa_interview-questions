from collections import deque

def advantage_count(nums1: list[int], nums2: list[int]) -> list[int]:
    mine = deque(sorted(nums1))
    result = [0] * len(nums1)
    for i in sorted(range(len(nums2)), key=lambda i: -nums2[i]):
        result[i] = mine.pop() if mine[-1] > nums2[i] else mine.popleft()
    return result
