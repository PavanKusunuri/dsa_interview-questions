from bisect import bisect_left, insort

def median_sliding_window(nums: list[int], k: int) -> list[float]:
    window = sorted(nums[:k])
    result = []
    for i in range(k, len(nums) + 1):
        result.append((window[(k - 1) // 2] + window[k // 2]) / 2)
        if i < len(nums):
            del window[bisect_left(window, nums[i - k])]
            insort(window, nums[i])
    return result
