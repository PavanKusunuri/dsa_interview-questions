def valid_strings(n: int) -> list[str]:
    words = ["0", "1"]
    for _ in range(n - 1):
        words = [w + c for w in words for c in ("1" if w[-1] == "0" else "01")]
    return words
