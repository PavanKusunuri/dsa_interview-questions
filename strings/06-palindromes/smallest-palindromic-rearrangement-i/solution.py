def smallest_palindrome_rearrangement(s: str) -> str:
    n = len(s)
    half = "".join(sorted(s[:n // 2]))
    return half + s[n // 2:(n + 1) // 2] + half[::-1]
