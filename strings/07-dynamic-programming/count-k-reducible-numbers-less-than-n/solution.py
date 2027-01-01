def count_k_reducible_numbers(s: str, k: int) -> int:
    mod, n = 10**9 + 7, len(s)
    steps = [0] * (n + 1)
    for c in range(2, n + 1):
        steps[c] = 1 + steps[bin(c).count("1")]
    rows = [[1]]
    for i in range(1, n):
        prev = rows[-1]
        rows.append([1] + [(prev[j - 1] + prev[j]) % mod for j in range(1, i)] + [1])
    total = ones = 0
    for i, bit in enumerate(s):
        if bit != "1":
            continue
        free = n - i - 1
        for extra in range(free + 1):
            c = ones + extra
            if c and steps[c] < k:
                total = (total + rows[free][extra]) % mod
        ones += 1
    return total
