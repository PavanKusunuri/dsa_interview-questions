def max_score(points: list[int], m: int) -> int:
    n = len(points)

    def moves_needed(goal):
        used = extra = 0
        for i, p in enumerate(points):
            need = (goal + p - 1) // p - extra
            if i == n - 1 and need <= 0:
                break
            visits = max(need, 1)
            used += 2 * visits - 1
            extra = visits - 1
            if used > m:
                break
        return used

    low, high = 0, (m + 1) // 2 * points[0]
    while low < high:
        mid = (low + high + 1) // 2
        if moves_needed(mid) <= m:
            low = mid
        else:
            high = mid - 1
    return low
