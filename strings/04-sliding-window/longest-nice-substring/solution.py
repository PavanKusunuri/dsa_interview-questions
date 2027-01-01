def longest_nice_substring(s: str) -> str:
    chars = set(s)
    for i, c in enumerate(s):
        if c.swapcase() not in chars:
            return max(longest_nice_substring(s[:i]), longest_nice_substring(s[i + 1:]), key=len)
    return s
