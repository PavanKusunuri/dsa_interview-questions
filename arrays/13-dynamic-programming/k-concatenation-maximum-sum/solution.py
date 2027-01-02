def k_concatenation_max_sum(arr: list[int], k: int) -> int:
    best = current = 0
    for x in arr * min(k, 2):
        current = max(0, current + x)
        best = max(best, current)
    if k > 2:
        best += (k - 2) * max(0, sum(arr))
    return best % (10**9 + 7)
