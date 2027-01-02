from collections import deque

def count_partitions(nums: list[int], k: int) -> int:
    MOD = 10**9 + 7
    low, high = deque(), deque()
    ways, prefix = 1, [0, 1]
    left = 0
    for i, x in enumerate(nums):
        while low and nums[low[-1]] >= x:
            low.pop()
        low.append(i)
        while high and nums[high[-1]] <= x:
            high.pop()
        high.append(i)
        while nums[high[0]] - nums[low[0]] > k:
            left += 1
            if low[0] < left:
                low.popleft()
            if high[0] < left:
                high.popleft()
        ways = (prefix[i + 1] - prefix[left]) % MOD
        prefix.append((prefix[-1] + ways) % MOD)
    return ways
