from functools import lru_cache

def is_scramble(s1: str, s2: str) -> bool:
    @lru_cache(maxsize=None)
    def solve(a: str, b: str) -> bool:
        if a == b:
            return True
        if sorted(a) != sorted(b):
            return False
        return any(
            (solve(a[:i], b[:i]) and solve(a[i:], b[i:]))
            or (solve(a[:i], b[-i:]) and solve(a[i:], b[:-i]))
            for i in range(1, len(a)))

    return solve(s1, s2)
