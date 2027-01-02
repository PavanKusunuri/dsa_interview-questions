def minimized_maximum(n: int, quantities: list[int]) -> int:
    low, high = 1, max(quantities)
    while low < high:
        mid = (low + high) // 2
        if sum((q + mid - 1) // mid for q in quantities) <= n:
            high = mid
        else:
            low = mid + 1
    return low
