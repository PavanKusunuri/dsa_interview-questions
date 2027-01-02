def min_operations_to_make_median_k(nums: list[int], k: int) -> int:
    s = sorted(nums)
    mid = len(s) // 2
    total = abs(s[mid] - k)
    total += sum(max(0, x - k) for x in s[:mid])
    total += sum(max(0, k - x) for x in s[mid + 1:])
    return total
