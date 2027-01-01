def num_ways(s: str) -> int:
    mod, n = 10**9 + 7, len(s)
    ones = [i for i, c in enumerate(s) if c == "1"]
    if len(ones) % 3:
        return 0
    if not ones:
        return (n - 1) * (n - 2) // 2 % mod
    third = len(ones) // 3
    return (ones[third] - ones[third - 1]) * (ones[2 * third] - ones[2 * third - 1]) % mod
