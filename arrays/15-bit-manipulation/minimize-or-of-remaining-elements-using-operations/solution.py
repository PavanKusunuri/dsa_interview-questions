def min_or_after_operations(nums: list[int], k: int) -> int:
    mask = result = 0
    for bit in range(29, -1, -1):
        mask |= 1 << bit
        current, merges = -1, 0
        for x in nums:
            current &= x & mask
            if current:
                merges += 1
            else:
                current = -1
        if merges > k:
            result |= 1 << bit
            mask ^= 1 << bit
    return result
