from math import inf

def min_number_of_primes(n, m):
    primes = []
    x = 2
    while len(primes) < m and x <= n:
        if all(x % p for p in primes):
            primes.append(x)
        x += 1
    best = [0] + [inf] * n
    for p in primes:
        for s in range(p, n + 1):
            best[s] = min(best[s], best[s - p] + 1)
    return best[n] if best[n] < inf else -1
