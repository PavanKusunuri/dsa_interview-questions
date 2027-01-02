def path_existence_queries(n: int, nums: list[int], maxDiff: int, queries: list[list[int]]) -> list[int]:
    order = sorted(range(n), key=nums.__getitem__)
    rank = [0] * n
    for i, node in enumerate(order):
        rank[node] = i
    far = []
    j = 0
    for i in range(n):
        while j + 1 < n and nums[order[j + 1]] - nums[order[i]] <= maxDiff:
            j += 1
        far.append(j)
    jumps = [far]
    for _ in range(n.bit_length()):
        last = jumps[-1]
        jumps.append([last[p] for p in last])
    result = []
    for u, v in queries:
        a, b = sorted((rank[u], rank[v]))
        if a == b:
            result.append(0)
            continue
        steps = 0
        for level in range(len(jumps) - 1, -1, -1):
            if jumps[level][a] < b:
                a = jumps[level][a]
                steps += 1 << level
        result.append(steps + 1 if far[a] >= b else -1)
    return result
