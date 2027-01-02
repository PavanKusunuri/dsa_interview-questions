from collections import defaultdict

def max_genetic_difference(parents: list[int], queries: list[list[int]]) -> list[int]:
    n = len(parents)
    children = [[] for _ in range(n)]
    for i, p in enumerate(parents):
        if p >= 0:
            children[p].append(i)
    asked = defaultdict(list)
    for q, (node, value) in enumerate(queries):
        asked[node].append((q, value))
    count = [0] * (1 << 19)  # trie as a heap: node 1 is the root
    result = [0] * len(queries)

    def update(x, delta):
        node = 1
        for bit in range(17, -1, -1):
            node = 2 * node + (x >> bit & 1)
            count[node] += delta

    stack = [(parents.index(-1), False)]
    while stack:
        node, leaving = stack.pop()
        if leaving:
            update(node, -1)
            continue
        update(node, 1)
        for q, value in asked.get(node, []):
            at, best = 1, 0
            for bit in range(17, -1, -1):
                want = 1 - (value >> bit & 1)
                if count[2 * at + want]:
                    at, best = 2 * at + want, best | 1 << bit
                else:
                    at = 2 * at + 1 - want
            result[q] = best
        stack.append((node, True))
        stack.extend((child, False) for child in children[node])
    return result
