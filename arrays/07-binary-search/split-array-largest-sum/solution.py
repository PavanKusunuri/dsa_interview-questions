def split_array(nums: list[int], k: int) -> int:
    def parts(limit):
        count, total = 1, 0
        for x in nums:
            if total + x > limit:
                count, total = count + 1, 0
            total += x
        return count

    low, high = max(nums), sum(nums)
    while low < high:
        mid = (low + high) // 2
        if parts(mid) <= k:
            high = mid
        else:
            low = mid + 1
    return low
