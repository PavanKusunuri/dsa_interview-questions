def palindrome_path(n: int, edges: list[list[int]], s: str, queries: list[str]) -> list[bool]:
    graph = [[] for _ in range(n)]
    for a, b in edges:
        graph[a].append(b)
        graph[b].append(a)
    parent, depth, order = [-1] * n, [0] * n, [0]
    for u in order:
        for v in graph[u]:
            if v != parent[u]:
                parent[v], depth[v] = u, depth[u] + 1
                order.append(v)
    size, heavy = [1] * n, [-1] * n
    for u in reversed(order[1:]):
        p = parent[u]
        size[p] += size[u]
        if heavy[p] < 0 or size[u] > size[heavy[p]]:
            heavy[p] = u
    head, enter, timer = [0] * n, [0] * n, 0
    stack = [0]
    while stack:
        start = u = stack.pop()
        while u >= 0:
            head[u] = start
            timer += 1
            enter[u] = timer
            stack.extend(v for v in graph[u] if v != parent[u] and v != heavy[u])
            u = heavy[u]
    # preorder that walks the heavy child first keeps every subtree contiguous
    tree = [0] * (n + 2)

    def toggle(i: int, mask: int) -> None:
        while i <= n:
            tree[i] ^= mask
            i += i & -i

    def toggle_subtree(u: int, mask: int) -> None:
        toggle(enter[u], mask)
        toggle(enter[u] + size[u], mask)

    def from_root(u: int) -> int:
        i, mask = enter[u], 0
        while i:
            mask ^= tree[i]
            i &= i - 1
        return mask

    def ancestor(u: int, v: int) -> int:
        while head[u] != head[v]:
            if depth[head[u]] < depth[head[v]]:
                u, v = v, u
            u = parent[head[u]]
        return u if depth[u] < depth[v] else v

    bits = [1 << (ord(c) - 97) for c in s]
    for u in range(n):
        toggle_subtree(u, bits[u])
    answer = []
    for query in queries:
        kind, first, second = query.split()
        u = int(first)
        if kind == "update":
            bit = 1 << (ord(second) - 97)
            toggle_subtree(u, bits[u] ^ bit)
            bits[u] = bit
        else:
            v = int(second)
            mask = from_root(u) ^ from_root(v) ^ bits[ancestor(u, v)]
            answer.append(mask & (mask - 1) == 0)
    return answer
