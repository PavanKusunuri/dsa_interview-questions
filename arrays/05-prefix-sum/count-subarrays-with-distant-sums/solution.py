from bisect import bisect_left, bisect_right, insort

def distant_subarrays(nums: list[int], goal: int, k: int) -> int:
    if not k:
        return len(nums) * (len(nums) + 1) // 2
    seen = [0]
    prefix = total = 0
    for x in nums:
        prefix += x
        total += len(seen) - bisect_left(seen, prefix - goal + k)
        total += bisect_right(seen, prefix - goal - k)
        insort(seen, prefix)
    return total
