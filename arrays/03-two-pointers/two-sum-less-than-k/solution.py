def two_sum_less_than_k(nums, k):
    a = sorted(nums)
    left, right = 0, len(a) - 1
    best = -1
    while left < right:
        total = a[left] + a[right]
        if total < k:
            best = max(best, total)
            left += 1
        else:
            right -= 1
    return best
