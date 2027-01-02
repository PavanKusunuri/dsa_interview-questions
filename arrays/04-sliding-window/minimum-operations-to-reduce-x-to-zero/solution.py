def min_operations(nums: list[int], x: int) -> int:
    want = sum(nums) - x
    if want < 0:
        return -1
    best, left, total = -1, 0, 0
    for right, v in enumerate(nums):
        total += v
        while total > want:
            total -= nums[left]
            left += 1
        if total == want:
            best = max(best, right - left + 1)
    return -1 if best < 0 else len(nums) - best
