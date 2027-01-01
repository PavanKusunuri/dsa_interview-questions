def divisor_substrings(num: int, k: int) -> int:
    s = str(num)
    parts = (int(s[i:i + k]) for i in range(len(s) - k + 1))
    return sum(p != 0 and num % p == 0 for p in parts)
