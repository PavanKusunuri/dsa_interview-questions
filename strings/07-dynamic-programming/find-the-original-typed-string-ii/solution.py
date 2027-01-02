from itertools import groupby

def possible_string_count(word: str, k: int) -> int:
    mod = 10**9 + 7
    runs = [sum(1 for _ in g) for _, g in groupby(word)]
    total = 1
    for r in runs:
        total = total * r % mod
    if len(runs) >= k:
        return total
    dp = [1] + [0] * (k - 1)
    for r in runs:
        prefix = [0]
        for v in dp:
            prefix.append((prefix[-1] + v) % mod)
        dp = [(prefix[x] - prefix[max(0, x - r)]) % mod for x in range(k)]
    return (total - sum(dp)) % mod
