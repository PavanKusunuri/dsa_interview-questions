def maximum_candies(candies: list[int], k: int) -> int:
    low, high = 0, max(candies)
    while low < high:
        mid = (low + high + 1) // 2
        if sum(c // mid for c in candies) >= k:
            low = mid
        else:
            high = mid - 1
    return low
