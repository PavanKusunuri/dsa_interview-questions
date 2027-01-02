def construct_array(n: int, k: int) -> list[int]:
    low, high = 1, k + 1
    result = []
    while low <= high:
        result.append(low)
        if low != high:
            result.append(high)
        low, high = low + 1, high - 1
    return result + list(range(k + 2, n + 1))
