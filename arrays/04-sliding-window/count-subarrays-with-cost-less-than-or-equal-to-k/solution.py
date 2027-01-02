from collections import deque

def count_subarrays(nums: list[int], k: int) -> int:
    low, high = deque(), deque()
    total = left = 0
    for right, x in enumerate(nums):
        while low and nums[low[-1]] >= x:
            low.pop()
        low.append(right)
        while high and nums[high[-1]] <= x:
            high.pop()
        high.append(right)
        while left <= right and (nums[high[0]] - nums[low[0]]) * (right - left + 1) > k:
            left += 1
            if low[0] < left:
                low.popleft()
            if high[0] < left:
                high.popleft()
        total += right - left + 1
    return total
