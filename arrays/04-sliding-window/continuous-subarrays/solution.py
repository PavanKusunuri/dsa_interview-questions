from collections import Counter

def continuous_subarrays(nums: list[int]) -> int:
    window = Counter()
    left = total = 0
    for right, x in enumerate(nums):
        window[x] += 1
        while max(window) - min(window) > 2:
            window[nums[left]] -= 1
            if not window[nums[left]]:
                del window[nums[left]]
            left += 1
        total += right - left + 1
    return total
