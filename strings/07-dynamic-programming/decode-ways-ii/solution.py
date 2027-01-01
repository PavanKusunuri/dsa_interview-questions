def num_decodings_wildcard(s: str) -> int:
    mod = 1_000_000_007

    def single(c: str) -> int:
        return 9 if c == "*" else int(c != "0")

    def pair(a: str, b: str) -> int:
        return sum((a == "*" or a == str(v // 10)) and
                   (b == str(v % 10) or (b == "*" and v % 10 != 0))
                   for v in range(10, 27))

    two_back, one_back, previous = 0, 1, ""
    for c in s:
        current = one_back * single(c)
        if previous:
            current += two_back * pair(previous, c)
        two_back, one_back, previous = one_back, current % mod, c
    return one_back
