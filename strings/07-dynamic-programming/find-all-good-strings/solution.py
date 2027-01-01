from functools import lru_cache

def find_good_strings(n: int, s1: str, s2: str, evil: str) -> int:
    mod, m = 10**9 + 7, len(evil)
    fail, k = [0] * m, 0
    for i in range(1, m):
        while k and evil[i] != evil[k]:
            k = fail[k - 1]
        k += evil[i] == evil[k]
        fail[i] = k

    @lru_cache(maxsize=None)
    def step(state: int, c: str) -> int:
        while state and evil[state] != c:
            state = fail[state - 1]
        return state + (evil[state] == c)

    @lru_cache(maxsize=None)
    def count(i: int, state: int, low: bool, high: bool) -> int:
        if state == m:
            return 0
        if i == n:
            return 1
        first = s1[i] if low else "a"
        last = s2[i] if high else "z"
        total = 0
        for code in range(ord(first), ord(last) + 1):
            c = chr(code)
            total += count(i + 1, step(state, c), low and c == first, high and c == last)
        return total % mod

    return count(0, 0, True, True)
