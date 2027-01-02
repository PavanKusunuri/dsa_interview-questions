def min_speed_on_time(dist: list[int], hour: float) -> int:
    if hour <= len(dist) - 1:
        return -1
    low, high = 1, 10**7
    while low < high:
        mid = (low + high) // 2
        if sum((d + mid - 1) // mid for d in dist[:-1]) + dist[-1] / mid <= hour + 1e-9:
            high = mid
        else:
            low = mid + 1
    return low
