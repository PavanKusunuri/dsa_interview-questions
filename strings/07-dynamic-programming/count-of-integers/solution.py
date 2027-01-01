from functools import lru_cache

def count_integers(num1: str, num2: str, min_sum: int, max_sum: int) -> int:
    def upto(limit: str) -> int:
        @lru_cache(maxsize=None)
        def count(i: int, total: int, tight: bool) -> int:
            if total > max_sum:
                return 0
            if i == len(limit):
                return total >= min_sum
            top = int(limit[i]) if tight else 9
            return sum(count(i + 1, total + d, tight and d == top) for d in range(top + 1)) % (10**9 + 7)

        return count(0, 0, True)

    first = min_sum <= sum(map(int, num1)) <= max_sum
    return (upto(num2) - upto(num1) + first) % (10**9 + 7)
