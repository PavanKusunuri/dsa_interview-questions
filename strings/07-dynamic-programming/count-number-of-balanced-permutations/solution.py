from collections import Counter

def count_balanced_permutations(num: str) -> int:
    mod = 10**9 + 7
    total, n = sum(map(int, num)), len(num)
    if total % 2:
        return 0
    even, target = (n + 1) // 2, total // 2
    fact = [1] * (n + 1)
    for i in range(1, n + 1):
        fact[i] = fact[i - 1] * i % mod
    inverse = [pow(f, mod - 2, mod) for f in fact]
    count = Counter(map(int, num))
    dp = {(0, 0): 1}
    for digit, copies in count.items():
        new: dict[tuple, int] = {}
        for (used, value), ways in dp.items():
            for a in range(min(copies, even - used) + 1):
                if value + a * digit > target:
                    break
                key = (used + a, value + a * digit)
                new[key] = (new.get(key, 0) + ways * inverse[a] * inverse[copies - a]) % mod
        dp = new
    return dp.get((even, target), 0) * fact[even] * fact[n - even] % mod
