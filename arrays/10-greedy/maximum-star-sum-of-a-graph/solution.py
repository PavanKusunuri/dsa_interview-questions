from heapq import nlargest

def max_star_sum(vals: list[int], edges: list[list[int]], k: int) -> int:
    near = [[] for _ in vals]
    for a, b in edges:
        if vals[b] > 0:
            near[a].append(vals[b])
        if vals[a] > 0:
            near[b].append(vals[a])
    return max(v + sum(nlargest(k, near[i])) for i, v in enumerate(vals))
