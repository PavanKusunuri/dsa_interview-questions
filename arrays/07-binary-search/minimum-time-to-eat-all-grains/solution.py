def minimum_time(hens, grains):
    hens, grains = sorted(hens), sorted(grains)

    def enough(limit):
        i = 0
        for hen in hens:
            if i == len(grains):
                break
            left = hen - grains[i]
            if left > limit:
                return False
            if left > 0:
                reach = hen + max(limit - 2 * left, (limit - left) // 2, 0)
            else:
                reach = hen + limit
            while i < len(grains) and grains[i] <= reach:
                i += 1
        return i == len(grains)

    low, high = 0, 2 * (max(hens[-1], grains[-1]) - min(hens[0], grains[0]))
    while low < high:
        mid = (low + high) // 2
        if enough(mid):
            high = mid
        else:
            low = mid + 1
    return low
