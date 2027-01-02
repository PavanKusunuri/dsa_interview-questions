def min_eating_speed(piles: list[int], h: int) -> int:
    low, high = 1, max(piles)
    while low < high:
        mid = (low + high) // 2
        if sum((p + mid - 1) // mid for p in piles) <= h:
            high = mid
        else:
            low = mid + 1
    return low
