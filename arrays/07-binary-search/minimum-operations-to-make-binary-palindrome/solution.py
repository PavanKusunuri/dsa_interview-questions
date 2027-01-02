from bisect import bisect_left

def min_operations(nums: list[int]) -> list[int]:
    found = [x for x in range(1, 2 * max(nums) + 2) if bin(x)[2:] == bin(x)[:1:-1]]
    result = []
    for x in nums:
        i = bisect_left(found, x)
        result.append(min(abs(x - p) for p in found[max(i - 1, 0):i + 1]))
    return result
