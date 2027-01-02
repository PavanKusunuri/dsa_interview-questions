from collections import deque

def longest_subarray(nums: list[int], limit: int) -> int:
    high, low = deque(), deque()
    left = best = 0
    for right, x in enumerate(nums):
        while high and high[-1] < x:
            high.pop()
        while low and low[-1] > x:
            low.pop()
        high.append(x)
        low.append(x)
        while high[0] - low[0] > limit:
            if nums[left] == high[0]:
                high.popleft()
            if nums[left] == low[0]:
                low.popleft()
            left += 1
        best = max(best, right - left + 1)
    return best
