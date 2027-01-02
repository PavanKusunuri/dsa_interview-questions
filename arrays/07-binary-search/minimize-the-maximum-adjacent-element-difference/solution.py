def min_difference(nums: list[int]) -> int:
    n = len(nums)
    base, gaps, beside = 0, [], []
    i = 0
    while i < n:
        if nums[i] != -1:
            if i and nums[i - 1] != -1:
                base = max(base, abs(nums[i] - nums[i - 1]))
            i += 1
            continue
        j = i
        while j < n and nums[j] == -1:
            j += 1
        ends = ([nums[i - 1]] if i else []) + ([nums[j]] if j < n else [])
        gaps.append((ends, j - i))
        beside += ends
        i = j
    if not beside:
        return base
    low_end, high_end = min(beside), max(beside)

    def fits(d):
        x, y = low_end + d, high_end - d
        for ends, length in gaps:
            if all(abs(e - x) <= d for e in ends) or all(abs(e - y) <= d for e in ends):
                continue
            if length >= 2 and len(ends) == 2 and abs(x - y) <= d:
                a, b = ends
                if (abs(a - x) <= d and abs(b - y) <= d) or (abs(a - y) <= d and abs(b - x) <= d):
                    continue
            return False
        return True

    low, high = base, 10**9
    while low < high:
        mid = (low + high) // 2
        if fits(mid):
            high = mid
        else:
            low = mid + 1
    return low
