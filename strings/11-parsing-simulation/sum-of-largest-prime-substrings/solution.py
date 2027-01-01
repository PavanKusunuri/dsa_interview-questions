def sum_of_largest_primes(s: str) -> int:
    def is_prime(x: int) -> bool:
        if x < 2:
            return False
        d = 2
        while d * d <= x:
            if x % d == 0:
                return False
            d += 1
        return True

    values = {int(s[i:j]) for i in range(len(s)) for j in range(i + 1, len(s) + 1)}
    return sum(sorted((v for v in values if is_prime(v)), reverse=True)[:3])
