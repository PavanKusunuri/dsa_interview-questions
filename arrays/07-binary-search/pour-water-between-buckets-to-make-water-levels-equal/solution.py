def equalize_water(buckets, loss):
    keep = (100 - loss) / 100
    low, high = 0.0, float(max(buckets))
    while high - low > 1e-7:
        mid = (low + high) / 2
        surplus = sum(x - mid for x in buckets if x > mid)
        deficit = sum(mid - x for x in buckets if x < mid)
        if surplus * keep >= deficit:
            low = mid
        else:
            high = mid
    return low
