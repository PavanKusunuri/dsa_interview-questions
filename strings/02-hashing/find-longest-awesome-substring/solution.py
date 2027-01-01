def longest_awesome(s: str) -> int:
    first = [len(s)] * 1024
    first[0] = -1
    mask = best = 0
    for i, c in enumerate(s):
        mask ^= 1 << int(c)
        earliest = min(first[mask], min(first[mask ^ (1 << b)] for b in range(10)))
        best = max(best, i - earliest)
        first[mask] = min(first[mask], i)
    return best
