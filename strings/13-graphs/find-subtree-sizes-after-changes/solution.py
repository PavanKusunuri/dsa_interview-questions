def find_subtree_sizes(parent: list[int], s: str) -> list[int]:
    n = len(parent)
    children = [[] for _ in range(n)]
    for i in range(1, n):
        children[parent[i]].append(i)
    new_parent = parent[:]
    latest: dict[str, list[int]] = {}
    order = []
    stack = [(0, False)]
    while stack:
        node, leaving = stack.pop()
        path = latest.setdefault(s[node], [])
        if leaving:
            path.pop()
            continue
        if path:
            new_parent[node] = path[-1]
        path.append(node)
        order.append(node)
        stack.append((node, True))
        stack.extend((child, False) for child in children[node])
    size = [1] * n
    for node in reversed(order[1:]):
        size[new_parent[node]] += size[node]
    return size
