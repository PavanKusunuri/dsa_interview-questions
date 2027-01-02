def sum_odd_length_subarrays(arr: list[int]) -> int:
    n = len(arr)
    return sum(x * (((i + 1) * (n - i) + 1) // 2) for i, x in enumerate(arr))
