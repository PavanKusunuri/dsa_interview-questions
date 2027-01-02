def count_valid_substrings(s: str) -> int:
    latest, total = -1, 0
    for j in range(len(s)):
        if j >= 2 and s[j - 2:j + 1] == "abc":
            latest = j - 2
        total += j - latest
    return total
