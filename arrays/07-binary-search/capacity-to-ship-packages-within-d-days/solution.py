def ship_within_days(weights: list[int], days: int) -> int:
    def needed(capacity):
        count, load = 1, 0
        for w in weights:
            if load + w > capacity:
                count, load = count + 1, 0
            load += w
        return count

    low, high = max(weights), sum(weights)
    while low < high:
        mid = (low + high) // 2
        if needed(mid) <= days:
            high = mid
        else:
            low = mid + 1
    return low
