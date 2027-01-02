from collections import defaultdict

def check_ways(pairs: list[list[int]]) -> int:
    near = defaultdict(set)
    for a, b in pairs:
        near[a].add(b)
        near[b].add(a)
    order = sorted(near, key=lambda v: -len(near[v]))
    if len(near[order[0]]) != len(near) - 1:
        return 0
    rank = {order[0]: 0}
    answer = 1
    for i, node in enumerate(order[1:], 1):
        rank[node] = i
        earlier = [v for v in near[node] if v in rank and v != node]
        if not earlier:
            return 0
        parent = max(earlier, key=rank.__getitem__)
        if any(v != parent and v not in near[parent] for v in near[node]):
            return 0
        if len(near[parent]) == len(near[node]):
            answer = 2
    return answer
