from math import factorial

def permute(n: int, k: int) -> list[int]:
    left = list(range(1, n + 1))
    result = []
    for position in range(n):
        for i, x in enumerate(left):
            if result and x % 2 == result[-1] % 2:
                continue
            rest = n - position - 1
            odd = sum(v % 2 for v in left) - x % 2
            even = rest - odd
            following = 1 - x % 2
            same, other = (odd, even) if following == 1 else (even, odd)
            ways = factorial(odd) * factorial(even) if same - other in (0, 1) else 0
            if k <= ways:
                result.append(x)
                left.pop(i)
                break
            k -= ways
        else:
            return []
    return result
