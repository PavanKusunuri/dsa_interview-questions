from collections import Counter

def count_subarrays(nums: list[int], k: int) -> int:
    at = nums.index(k)
    left = Counter([0])
    balance = 0
    for i in range(at - 1, -1, -1):
        balance += 1 if nums[i] > k else -1
        left[balance] += 1
    total = balance = 0
    for i in range(at, len(nums)):
        if i > at:
            balance += 1 if nums[i] > k else -1
        total += left[-balance] + left[1 - balance]
    return total
