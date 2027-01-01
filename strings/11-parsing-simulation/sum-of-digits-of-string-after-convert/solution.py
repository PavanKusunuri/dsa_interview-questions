def get_lucky(s: str, k: int) -> int:
    digits = "".join(str(ord(c) - ord("a") + 1) for c in s)
    for _ in range(k):
        digits = str(sum(map(int, digits)))
    return int(digits)
