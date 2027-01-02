def find_special_integer(arr: list[int]) -> int:
    step = len(arr) // 4
    return next(a for a, b in zip(arr, arr[step:]) if a == b)
