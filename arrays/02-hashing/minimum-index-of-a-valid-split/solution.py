from collections import Counter

def minimum_index(nums: list[int]) -> int:
    value, total = Counter(nums).most_common(1)[0]
    left = 0
    for i in range(len(nums) - 1):
        left += nums[i] == value
        if 2 * left > i + 1 and 2 * (total - left) > len(nums) - i - 1:
            return i
    return -1
