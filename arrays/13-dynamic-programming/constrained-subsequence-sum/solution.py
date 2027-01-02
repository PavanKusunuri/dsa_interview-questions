from collections import deque
from math import inf

def constrained_subset_sum(nums: list[int], k: int) -> int:
    window = deque()  # (index, best), best decreasing
    result = -inf
    for i, x in enumerate(nums):
        if window and window[0][0] < i - k:
            window.popleft()
        best = x + max(0, window[0][1] if window else 0)
        while window and window[-1][1] <= best:
            window.pop()
        window.append((i, best))
        result = max(result, best)
    return result
