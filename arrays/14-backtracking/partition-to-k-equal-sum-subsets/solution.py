def can_partition_k_subsets(nums: list[int], k: int) -> bool:
    total = sum(nums)
    if total % k:
        return False
    target = total // k
    fill = [-1] * (1 << len(nums))
    fill[0] = 0
    for mask in range(1 << len(nums)):
        if fill[mask] < 0:
            continue
        for i, x in enumerate(nums):
            after = mask | 1 << i
            if after != mask and fill[mask] + x <= target:
                fill[after] = (fill[mask] + x) % target
    return fill[-1] == 0
