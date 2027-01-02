def smallest_distance_pair(nums: list[int], k: int) -> int:
    s = sorted(nums)
    low, high = 0, s[-1] - s[0]
    while low < high:
        mid = (low + high) // 2
        count = left = 0
        for right, x in enumerate(s):
            while x - s[left] > mid:
                left += 1
            count += right - left
        if count >= k:
            high = mid
        else:
            low = mid + 1
    return low
