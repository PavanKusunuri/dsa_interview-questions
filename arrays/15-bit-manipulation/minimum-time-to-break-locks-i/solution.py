from math import inf

def find_minimum_time(strength: list[int], k: int) -> int:
    n = len(strength)
    best = [0] + [inf] * ((1 << n) - 1)
    for mask in range(1 << n):
        speed = 1 + k * bin(mask).count("1")
        for i, s in enumerate(strength):
            if not mask >> i & 1:
                key = mask | 1 << i
                best[key] = min(best[key], best[mask] + (s + speed - 1) // speed)
    return best[-1]
