def maximum_gap(nums: list[int]) -> int:
    low, high = min(nums), max(nums)
    if low == high:
        return 0
    width = max(1, (high - low) // (len(nums) - 1))
    buckets = {}
    for x in nums:
        k = (x - low) // width
        a, b = buckets.get(k, (x, x))
        buckets[k] = (min(a, x), max(b, x))
    best, previous = 0, low
    for k in range((high - low) // width + 1):
        if k in buckets:
            best = max(best, buckets[k][0] - previous)
            previous = buckets[k][1]
    return best
