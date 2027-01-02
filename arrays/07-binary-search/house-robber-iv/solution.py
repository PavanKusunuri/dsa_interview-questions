def min_capability(nums: list[int], k: int) -> int:
    low, high = min(nums), max(nums)
    while low < high:
        mid = (low + high) // 2
        taken, free = 0, True
        for x in nums:
            if free and x <= mid:
                taken, free = taken + 1, False
            else:
                free = True
        if taken >= k:
            high = mid
        else:
            low = mid + 1
    return low
