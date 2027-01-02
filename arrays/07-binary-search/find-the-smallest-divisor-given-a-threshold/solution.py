def smallest_divisor(nums: list[int], threshold: int) -> int:
    low, high = 1, max(nums)
    while low < high:
        mid = (low + high) // 2
        if sum((x + mid - 1) // mid for x in nums) <= threshold:
            high = mid
        else:
            low = mid + 1
    return low
