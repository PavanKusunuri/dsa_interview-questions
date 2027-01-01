def max_palindrome_product(s: str) -> int:
    sizes = {}
    for mask in range(1, 1 << len(s)):
        sub = [c for i, c in enumerate(s) if mask >> i & 1]
        if sub == sub[::-1]:
            sizes[mask] = len(sub)
    return max((n * m for a, n in sizes.items() for b, m in sizes.items() if not a & b), default=0)
