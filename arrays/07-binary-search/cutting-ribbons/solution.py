def max_length(ribbons, k):
    low, high = 0, max(ribbons)
    while low < high:
        mid = (low + high + 1) // 2
        if sum(r // mid for r in ribbons) >= k:
            low = mid
        else:
            high = mid - 1
    return low
