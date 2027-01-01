def count_segments(s: str) -> int:
    return sum(c != " " and (i == 0 or s[i - 1] == " ") for i, c in enumerate(s))
