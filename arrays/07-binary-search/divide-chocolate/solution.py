def maximize_sweetness(sweetness, k):
    low, high = 1, sum(sweetness) // (k + 1)
    while low <= high:
        mid = (low + high) // 2
        pieces = total = 0
        for x in sweetness:
            total += x
            if total >= mid:
                pieces += 1
                total = 0
        if pieces > k:
            low = mid + 1
        else:
            high = mid - 1
    return high
