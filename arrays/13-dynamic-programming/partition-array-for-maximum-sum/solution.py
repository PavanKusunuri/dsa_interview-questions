def max_sum_after_partitioning(arr: list[int], k: int) -> int:
    best = [0] * (len(arr) + 1)
    for i in range(1, len(arr) + 1):
        top = 0
        for size in range(1, min(k, i) + 1):
            top = max(top, arr[i - size])
            best[i] = max(best[i], best[i - size] + top * size)
    return best[-1]
