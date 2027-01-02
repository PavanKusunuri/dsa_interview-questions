from itertools import accumulate

def max_power(stations: list[int], r: int, k: int) -> int:
    n = len(stations)
    prefix = [0, *accumulate(stations)]
    power = [prefix[min(n, i + r + 1)] - prefix[max(0, i - r)] for i in range(n)]

    def possible(target):
        added = [0] * n
        window = used = 0
        for i in range(n):
            if i > 2 * r:
                window -= added[i - 2 * r - 1]
            need = target - power[i] - window
            if need > 0:
                used += need
                if used > k:
                    return False
                added[i] = need
                window += need
        return True

    low = min(power)
    high = low + k
    while low < high:
        mid = (low + high + 1) // 2
        if possible(mid):
            low = mid
        else:
            high = mid - 1
    return low
