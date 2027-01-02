def contains_pattern(arr: list[int], m: int, k: int) -> bool:
    run = 0
    for a, b in zip(arr, arr[m:]):
        run = run + 1 if a == b else 0
        if run == (k - 1) * m:
            return True
    return False
