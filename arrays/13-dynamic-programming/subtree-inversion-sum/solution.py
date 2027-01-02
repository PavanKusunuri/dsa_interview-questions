def subtree_inversion_sum(edges: list[list[int]], nums: list[int], k: int) -> int:
    adjacent = [[] for _ in nums]
    for u, v in edges:
        adjacent[u].append(v)
        adjacent[v].append(u)
    parent = [-1] * len(nums)
    order = [0]
    for node in order:
        for child in adjacent[node]:
            if child != parent[node]:
                parent[child] = node
                order.append(child)
    high = [[0] * (k + 1) for _ in nums]
    low = [[0] * (k + 1) for _ in nums]
    for node in reversed(order):
        value = nums[node]
        best = [value + high[node][min(d + 1, k)] for d in range(k + 1)]
        worst = [value + low[node][min(d + 1, k)] for d in range(k + 1)]
        inverted_best = -(value + low[node][1])
        inverted_worst = -(value + high[node][1])
        best[k] = max(best[k], inverted_best)
        worst[k] = min(worst[k], inverted_worst)
        up = parent[node]
        if up < 0:
            return best[k]
        high[up] = [a + b for a, b in zip(high[up], best)]
        low[up] = [a + b for a, b in zip(low[up], worst)]
        high[node] = low[node] = None
