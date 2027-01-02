def component_value(nums: list[int], edges: list[list[int]]) -> int:
    n = len(nums)
    graph = [[] for _ in range(n)]
    for a, b in edges:
        graph[a].append(b)
        graph[b].append(a)
    parent, order = [-1] * n, [0]
    for node in order:
        for other in graph[node]:
            if other != parent[node]:
                parent[other] = node
                order.append(other)
    total = sum(nums)
    for pieces in range(min(n, total // max(nums)), 1, -1):
        if total % pieces:
            continue
        value = total // pieces
        carried = nums[:]
        for node in reversed(order[1:]):
            if carried[node] > value:
                break
            if carried[node] < value:
                carried[parent[node]] += carried[node]
        else:
            if carried[0] == value:
                return pieces - 1
    return 0
