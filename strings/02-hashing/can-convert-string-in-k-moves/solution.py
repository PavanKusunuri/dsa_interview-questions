def can_convert_string(s: str, t: str, k: int) -> bool:
    if len(s) != len(t):
        return False
    used = [0] * 26
    for a, b in zip(s, t):
        d = (ord(b) - ord(a)) % 26
        if d:
            if d + 26 * used[d] > k:
                return False
            used[d] += 1
    return True
