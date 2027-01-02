def max_distance(position: list[int], m: int) -> int:
    spots = sorted(position)

    def fits(gap):
        count, last = 1, spots[0]
        for p in spots:
            if p - last >= gap:
                count, last = count + 1, p
        return count >= m

    low, high = 1, spots[-1] - spots[0]
    while low < high:
        mid = (low + high + 1) // 2
        if fits(mid):
            low = mid
        else:
            high = mid - 1
    return low
