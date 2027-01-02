def count_subarrays(nums: list[int], min_k: int, max_k: int) -> int:
    total = 0
    bad = low = high = -1
    for i, x in enumerate(nums):
        if not min_k <= x <= max_k:
            bad = i
        if x == min_k:
            low = i
        if x == max_k:
            high = i
        total += max(0, min(low, high) - bad)
    return total
