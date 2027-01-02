def min_cost(source: str, target: str, rules: list[list[str]], costs: list[int]) -> int:
    n = len(source)
    priced = [(pattern, replacement, len(pattern), cost + pattern.count("*"))
              for (pattern, replacement), cost in zip(rules, costs)]
    inf = float("inf")
    best = [0] + [inf] * n
    for i in range(n):
        here = best[i]
        if here == inf:
            continue
        if source[i] == target[i]:
            best[i + 1] = min(best[i + 1], here)
        for pattern, replacement, size, cost in priced:
            if (here + cost < (best[i + size] if i + size <= n else -1)
                    and target.startswith(replacement, i)
                    and all(p == "*" or p == source[i + j] for j, p in enumerate(pattern))):
                best[i + size] = here + cost
    return -1 if best[n] == inf else best[n]
