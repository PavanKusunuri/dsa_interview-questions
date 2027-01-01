def has_all_codes(s: str, k: int) -> bool:
    return len({s[i:i + k] for i in range(len(s) - k + 1)}) == 1 << k
