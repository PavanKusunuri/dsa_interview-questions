def min_increment_operations(nums: list[int], k: int) -> int:
    a = b = c = 0
    for x in nums:
        a, b, c = b, c, max(0, k - x) + min(a, b, c)
    return min(a, b, c)
