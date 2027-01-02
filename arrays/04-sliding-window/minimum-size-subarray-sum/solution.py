from math import inf

def min_sub_array_len(target: int, nums: list[int]) -> int:
    best, total, left = inf, 0, 0
    for right, x in enumerate(nums):
        total += x
        while total >= target:
            best = min(best, right - left + 1)
            total -= nums[left]
            left += 1
    return best if best < inf else 0
