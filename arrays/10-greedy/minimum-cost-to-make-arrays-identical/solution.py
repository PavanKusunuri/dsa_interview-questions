def min_cost(arr: list[int], brr: list[int], k: int) -> int:
    kept = sum(abs(a - b) for a, b in zip(arr, brr))
    return min(kept, k + sum(abs(a - b) for a, b in zip(sorted(arr), sorted(brr))))
