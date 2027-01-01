def suffix_array(s: str) -> list[int]:
    n = len(s)
    rank = [ord(c) for c in s]
    order = list(range(n))
    k = 1
    while n > 1:
        def key(i: int) -> tuple[int, int]:
            return rank[i], rank[i + k] if i + k < n else -1

        order.sort(key=key)
        new = [0] * n
        for a, b in zip(order, order[1:]):
            new[b] = new[a] + (key(a) != key(b))
        rank = new
        if rank[order[-1]] == n - 1:
            break
        k *= 2
    return order
