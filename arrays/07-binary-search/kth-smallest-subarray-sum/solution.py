def kth_smallest_subarray_sum(nums, k):
    def count(limit):
        total = left = window = 0
        for right, x in enumerate(nums):
            window += x
            while window > limit:
                window -= nums[left]
                left += 1
            total += right - left + 1
        return total

    low, high = min(nums), sum(nums)
    while low < high:
        mid = (low + high) // 2
        if count(mid) >= k:
            high = mid
        else:
            low = mid + 1
    return low
