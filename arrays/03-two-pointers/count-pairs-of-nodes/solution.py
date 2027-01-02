from collections import Counter

def count_pairs(n: int, edges: list[list[int]], queries: list[int]) -> list[int]:
    degree = [0] * (n + 1)
    shared = Counter()
    for a, b in edges:
        degree[a] += 1
        degree[b] += 1
        shared[min(a, b), max(a, b)] += 1
    s = sorted(degree[1:])
    result = []
    for q in queries:
        total, j = 0, n
        for i in range(n):
            while j and s[i] + s[j - 1] > q:
                j -= 1
            total += n - max(j, i + 1)
        for (a, b), count in shared.items():
            both = degree[a] + degree[b]
            if both > q >= both - count:
                total -= 1
        result.append(total)
    return result
