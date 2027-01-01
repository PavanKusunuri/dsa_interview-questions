def is_substring_present(s: str) -> bool:
    backwards = s[::-1]
    return any(s[i:i + 2] in backwards for i in range(len(s) - 1))
