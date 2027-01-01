def num_decodings(s: str) -> int:
    two_back, one_back = 0, 1
    for i, c in enumerate(s):
        current = one_back if c != "0" else 0
        if i and 10 <= int(s[i - 1:i + 1]) <= 26:
            current += two_back
        two_back, one_back = one_back, current
    return one_back if s else 0
