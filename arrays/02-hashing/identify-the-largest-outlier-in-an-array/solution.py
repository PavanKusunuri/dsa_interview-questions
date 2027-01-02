from collections import Counter

def get_largest_outlier(nums: list[int]) -> int:
    total = sum(nums)
    count = Counter(nums)
    return max(total - 2 * s for s in count if count[total - 2 * s] > (total - 2 * s == s))
