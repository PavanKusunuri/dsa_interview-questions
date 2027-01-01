def get_smallest_string(n: int, k: int) -> str:
    result, extra = ["a"] * n, k - n
    for i in range(n - 1, -1, -1):
        add = min(25, extra)
        result[i] = chr(ord("a") + add)
        extra -= add
    return "".join(result)
