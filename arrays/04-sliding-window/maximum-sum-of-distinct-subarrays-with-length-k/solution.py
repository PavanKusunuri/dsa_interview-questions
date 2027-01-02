from collections import Counter

def maximum_subarray_sum(nums: list[int], k: int) -> int:
    count = Counter()
    window = best = 0
    for i, x in enumerate(nums):
        count[x] += 1
        window += x
        if i >= k:
            old = nums[i - k]
            window -= old
            count[old] -= 1
            if not count[old]:
                del count[old]
        if len(count) == k:
            best = max(best, window)
    return best
