from bisect import bisect_right, insort

def min_threshold(nums, k):
    def pairs(x):
        seen = []
        total = 0
        for v in nums:
            total += bisect_right(seen, v + x) - bisect_right(seen, v)
            if total >= k:
                return True
            insort(seen, v)
        return False

    low, high = 1, max(nums) - min(nums) + 1
    limit = high
    while low < high:
        mid = (low + high) // 2
        if pairs(mid):
            high = mid
        else:
            low = mid + 1
    return low if low < limit else -1
