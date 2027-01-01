def get_smallest_string(s: str, k: int) -> str:
    chars = list(s)
    for i, c in enumerate(chars):
        code = ord(c) - 97
        cost = min(code, 26 - code)
        if cost <= k:
            chars[i], k = "a", k - cost
        else:
            chars[i], k = chr(ord(c) - k), 0
    return "".join(chars)
