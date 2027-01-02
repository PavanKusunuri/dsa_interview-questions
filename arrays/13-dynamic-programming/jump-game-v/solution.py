def max_jumps(arr: list[int], d: int) -> int:
    best = [1] * len(arr)
    for i in sorted(range(len(arr)), key=arr.__getitem__):
        for step in (1, -1):
            for x in range(1, d + 1):
                j = i + step * x
                if not (0 <= j < len(arr) and arr[j] < arr[i]):
                    break
                best[i] = max(best[i], best[j] + 1)
    return max(best)
