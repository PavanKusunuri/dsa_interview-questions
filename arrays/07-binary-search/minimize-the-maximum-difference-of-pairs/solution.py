def minimize_max(nums: list[int], p: int) -> int:
    s = sorted(nums)
    low, high = 0, s[-1] - s[0]
    while low < high:
        mid = (low + high) // 2
        pairs, i = 0, 1
        while i < len(s):
            if s[i] - s[i - 1] <= mid:
                pairs += 1
                i += 1
            i += 1
        if pairs >= p:
            high = mid
        else:
            low = mid + 1
    return low
