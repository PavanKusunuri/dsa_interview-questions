def maximum_tastiness(price: list[int], k: int) -> int:
    p = sorted(price)

    def fits(gap):
        count, last = 1, p[0]
        for x in p:
            if x - last >= gap:
                count, last = count + 1, x
        return count >= k

    low, high = 0, p[-1] - p[0]
    while low < high:
        mid = (low + high + 1) // 2
        if fits(mid):
            low = mid
        else:
            high = mid - 1
    return low
