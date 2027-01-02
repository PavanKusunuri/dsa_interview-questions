def min_days(bloom_day: list[int], m: int, k: int) -> int:
    if m * k > len(bloom_day):
        return -1

    def bouquets(day):
        made = run = 0
        for b in bloom_day:
            run = run + 1 if b <= day else 0
            if run == k:
                made, run = made + 1, 0
        return made

    low, high = min(bloom_day), max(bloom_day)
    while low < high:
        mid = (low + high) // 2
        if bouquets(mid) >= m:
            high = mid
        else:
            low = mid + 1
    return low
