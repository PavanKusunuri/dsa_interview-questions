from math import inf

def find_max_path_score(edges: list[list[int]], online: list[bool], k: int) -> int:
    n = len(online)
    graph = [[] for _ in range(n)]
    incoming = [0] * n
    for u, v, w in edges:
        if online[u] and online[v]:
            graph[u].append((v, w))
            incoming[v] += 1
    order = [i for i in range(n) if not incoming[i]]
    for node in order:
        for v, _ in graph[node]:
            incoming[v] -= 1
            if not incoming[v]:
                order.append(v)

    def reachable(least):
        distance = [inf] * n
        distance[0] = 0
        for node in order:
            d = distance[node]
            if d > k:
                continue
            for v, w in graph[node]:
                if w >= least and d + w < distance[v]:
                    distance[v] = d + w
        return distance[n - 1] <= k

    costs = sorted({w for _, _, w in edges})
    low, high, best = 0, len(costs) - 1, -1
    while low <= high:
        mid = (low + high) // 2
        if reachable(costs[mid]):
            best = costs[mid]
            low = mid + 1
        else:
            high = mid - 1
    return best
