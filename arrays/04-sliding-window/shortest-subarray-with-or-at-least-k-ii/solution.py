from math import inf

def minimum_subarray_length(nums: list[int], k: int) -> int:
    bits = [0] * 30
    value = left = 0
    best = inf
    for right, x in enumerate(nums):
        value |= x
        for b in range(30):
            bits[b] += x >> b & 1
        while left <= right and value >= k:
            best = min(best, right - left + 1)
            for b in range(30):
                if nums[left] >> b & 1:
                    bits[b] -= 1
                    if not bits[b]:
                        value &= ~(1 << b)
            left += 1
    return -1 if best == inf else best
