def make_smallest_palindrome(s: str) -> str:
    return "".join(map(min, s, s[::-1]))
