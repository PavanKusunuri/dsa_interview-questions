def min_operations(nums1: list[int], nums2: list[int], k: int) -> int:
    up = down = 0
    for a, b in zip(nums1, nums2):
        d = a - b
        if not k:
            if d:
                return -1
            continue
        if d % k:
            return -1
        if d > 0:
            down += d // k
        else:
            up -= d // k
    return up if up == down else -1
