def max_total_value(value: list[int], decay: list[int], m: int) -> int:
    pairs = list(zip(value, decay))

    def picks(least):
        return sum((v - least) // d + 1 for v, d in pairs if v >= least)

    low, high = 1, max(value) + 1
    while low < high:
        mid = (low + high) // 2
        if picks(mid) <= m:
            high = mid
        else:
            low = mid + 1
    total = taken = 0
    for v, d in pairs:
        if v >= low:
            c = (v - low) // d + 1
            taken += c
            total += c * v - d * c * (c - 1) // 2
    if low > 1:
        total += (m - taken) * (low - 1)
    return total % (10**9 + 7)
