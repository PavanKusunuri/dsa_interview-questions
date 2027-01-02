def max_profit(n: int, edges: list[list[int]], score: list[int]) -> int:
    need = [0] * n
    for u, v in edges:
        need[v] |= 1 << u
    best = [-1] * (1 << n)
    best[0] = 0
    for mask in range(1 << n):
        value = best[mask]
        if value < 0:
            continue
        position = bin(mask).count("1") + 1
        for i in range(n):
            if not mask >> i & 1 and mask & need[i] == need[i]:
                key = mask | 1 << i
                if value + score[i] * position > best[key]:
                    best[key] = value + score[i] * position
    return best[-1]
