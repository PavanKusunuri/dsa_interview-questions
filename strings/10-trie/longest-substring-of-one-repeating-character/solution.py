def longest_repeating(s: str, query_characters: str, query_indices: list[int]) -> list[int]:
    chars, n = list(s), len(s)
    prefix, suffix, best = [0] * (4 * n), [0] * (4 * n), [0] * (4 * n)

    def pull(node: int, low: int, mid: int, high: int) -> None:
        left, right = 2 * node, 2 * node + 1
        joins = chars[mid] == chars[mid + 1]
        prefix[node], suffix[node] = prefix[left], suffix[right]
        best[node] = max(best[left], best[right])
        if joins:
            best[node] = max(best[node], suffix[left] + prefix[right])
            if prefix[left] == mid - low + 1:
                prefix[node] += prefix[right]
            if suffix[right] == high - mid:
                suffix[node] += suffix[left]

    def update(node: int, low: int, high: int, index: int) -> None:
        if low == high:
            prefix[node] = suffix[node] = best[node] = 1
            return
        mid = (low + high) // 2
        if index <= mid:
            update(2 * node, low, mid, index)
        else:
            update(2 * node + 1, mid + 1, high, index)
        pull(node, low, mid, high)

    def build(node: int, low: int, high: int) -> None:
        if low == high:
            prefix[node] = suffix[node] = best[node] = 1
            return
        mid = (low + high) // 2
        build(2 * node, low, mid)
        build(2 * node + 1, mid + 1, high)
        pull(node, low, mid, high)

    build(1, 0, n - 1)
    result = []
    for c, i in zip(query_characters, query_indices):
        chars[i] = c
        update(1, 0, n - 1, i)
        result.append(best[1])
    return result
