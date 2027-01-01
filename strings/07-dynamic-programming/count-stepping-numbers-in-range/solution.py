from functools import lru_cache

def count_stepping_numbers(low: str, high: str) -> int:
    mod = 10**9 + 7

    def upto(limit: str) -> int:
        @lru_cache(maxsize=None)
        def count(i: int, previous: int, tight: bool, started: bool) -> int:
            if i == len(limit):
                return int(started)
            top = int(limit[i]) if tight else 9
            total = 0
            for d in range(top + 1):
                if started and abs(d - previous) != 1:
                    continue
                total += count(i + 1, d, tight and d == top, started or d > 0)
            return total % mod

        return count(0, 0, True, False)

    first = all(abs(int(a) - int(b)) == 1 for a, b in zip(low, low[1:]))
    return (upto(high) - upto(low) + first) % mod
