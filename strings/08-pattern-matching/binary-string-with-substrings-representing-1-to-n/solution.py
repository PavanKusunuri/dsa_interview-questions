def query_string(s: str, n: int) -> bool:
    return all(format(i, "b") in s for i in range(n, n // 2, -1))
