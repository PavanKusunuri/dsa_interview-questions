from math import inf

def min_size_subarray(nums: list[int], target: int) -> int:
    n = len(nums)
    copies, rest = divmod(target, sum(nums))
    if not rest:
        return copies * n
    best, total, left = inf, 0, 0
    for right in range(2 * n):
        total += nums[right % n]
        while total > rest:
            total -= nums[left % n]
            left += 1
        if total == rest:
            best = min(best, right - left + 1)
    return -1 if best == inf else copies * n + best
