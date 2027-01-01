def first_palindrome(words: list[str]) -> str:
    return next((w for w in words if w == w[::-1]), "")
