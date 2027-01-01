def can_permute_palindrome(s: str) -> bool:
    odd = set()
    for c in s:
        odd ^= {c}
    return len(odd) <= 1
