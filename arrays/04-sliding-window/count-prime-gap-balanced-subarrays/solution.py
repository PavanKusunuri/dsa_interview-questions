from collections import deque
from math import isqrt

def prime_subarray(nums: list[int], k: int) -> int:
    top = max(nums)
    prime = [False, False] + [True] * (top - 1)
    for p in range(2, isqrt(top) + 1):
        if prime[p]:
            prime[p * p::p] = [False] * len(range(p * p, top + 1, p))
    low, high = deque(), deque()
    total = left = 0
    last, second = -1, -1
    for i, x in enumerate(nums):
        if prime[x]:
            last, second = i, last
            while low and nums[low[-1]] >= x:
                low.pop()
            low.append(i)
            while high and nums[high[-1]] <= x:
                high.pop()
            high.append(i)
            while nums[high[0]] - nums[low[0]] > k:
                left = min(low[0], high[0]) + 1
                while low[0] < left:
                    low.popleft()
                while high[0] < left:
                    high.popleft()
        total += max(0, second - left + 1)
    return total
