from math import inf

def good_subtree_sum(vals: list[int], par: list[int]) -> int:
    n = len(vals)
    children = [[] for _ in range(n)]
    for i in range(1, n):
        children[par[i]].append(i)
    order = [0]
    for node in order:
        order += children[node]

    def insert(table, mask, value):
        free = 1023 & ~mask
        part = free
        while True:
            if table[part] + value > table[part | mask]:
                table[part | mask] = table[part] + value
            if not part:
                return
            part = (part - 1) & free

    solved = [None] * n
    total = 0
    for node in reversed(order):
        groups = sorted((solved[c] for c in children[node]), key=lambda g: len(g[1]), reverse=True)
        table, items = groups[0] if groups else ([0] + [-inf] * 1023, [])
        extra = [item for _, others in groups[1:] for item in others]
        digits = str(vals[node])
        if len(set(digits)) == len(digits):
            extra.append((sum(1 << int(d) for d in digits), vals[node]))
        for mask, value in extra:
            insert(table, mask, value)
            items.append((mask, value))
        solved[node] = (table, items)
        total += max(table)
    return total % (10**9 + 7)
