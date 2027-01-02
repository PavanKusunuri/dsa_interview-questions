from math import comb

def ways_to_fill_array(queries: list[list[int]]) -> list[int]:
    MOD = 10**9 + 7

    def answer(n, k):
        result, p = 1, 2
        while k > 1:
            if p * p > k:
                p = k
            exponent = 0
            while k % p == 0:
                k //= p
                exponent += 1
            if exponent:
                result = result * comb(n - 1 + exponent, exponent) % MOD
            p += 1
        return result

    return [answer(n, k) for n, k in queries]
