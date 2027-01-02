from math import inf

def minimum_time(power):
    n = len(power)
    best = [inf] * (1 << n)
    best[0] = 0
    for mask in range(1 << n):
        gain = bin(mask).count("1") + 1
        for i, p in enumerate(power):
            if not mask >> i & 1:
                days = best[mask] + (p + gain - 1) // gain
                if days < best[mask | 1 << i]:
                    best[mask | 1 << i] = days
    return best[-1]
