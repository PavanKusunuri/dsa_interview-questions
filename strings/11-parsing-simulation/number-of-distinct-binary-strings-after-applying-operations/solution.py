def count_distinct_strings(s: str, k: int) -> int:
    return pow(2, len(s) - k + 1, 10**9 + 7)
