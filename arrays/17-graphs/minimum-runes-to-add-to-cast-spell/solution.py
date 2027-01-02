def min_runes_to_add(n, crystals, flowFrom, flowTo):
    graph = [[] for _ in range(n)]
    back = [[] for _ in range(n)]
    for a, b in zip(flowFrom, flowTo):
        graph[a].append(b)
        back[b].append(a)
    order, seen = [], [False] * n
    for root in range(n):
        if seen[root]:
            continue
        seen[root] = True
        stack = [(root, iter(graph[root]))]
        while stack:
            node, children = stack[-1]
            for child in children:
                if not seen[child]:
                    seen[child] = True
                    stack.append((child, iter(graph[child])))
                    break
            else:
                stack.pop()
                order.append(node)
    part = [-1] * n
    parts = 0
    for root in reversed(order):
        if part[root] < 0:
            part[root] = parts
            stack = [root]
            while stack:
                node = stack.pop()
                for other in back[node]:
                    if part[other] < 0:
                        part[other] = parts
                        stack.append(other)
            parts += 1
    fed = {part[c] for c in crystals}
    fed |= {part[b] for a, b in zip(flowFrom, flowTo) if part[a] != part[b]}
    return parts - len(fed)
