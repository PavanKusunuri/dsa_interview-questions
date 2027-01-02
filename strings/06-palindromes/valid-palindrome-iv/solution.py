def make_palindrome(s: str) -> bool:
    return sum(s[i] != s[-1 - i] for i in range(len(s) // 2)) <= 2
