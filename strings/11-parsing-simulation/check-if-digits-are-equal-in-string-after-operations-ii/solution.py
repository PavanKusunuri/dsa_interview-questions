def has_same_digits(s: str) -> bool:
    small = [[1, 0, 0, 0, 0], [1, 1, 0, 0, 0], [1, 2, 1, 0, 0], [1, 3, 3, 1, 0], [1, 4, 1, 4, 1]]

    def binomial(n: int, k: int) -> int:
        mod2 = 1 if n & k == k else 0
        mod5 = 1
        while n and mod5:
            mod5 = mod5 * small[n % 5][k % 5] % 5
            n, k = n // 5, k // 5
        return (5 * mod2 + 6 * mod5) % 10

    n = len(s) - 2
    difference = 0
    for i in range(n + 1):
        difference += binomial(n, i) * (int(s[i]) - int(s[i + 1]))
    return difference % 10 == 0
