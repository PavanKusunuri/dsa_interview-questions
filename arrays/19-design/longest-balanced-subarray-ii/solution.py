def longest_balanced(nums: list[int]) -> int:
    n = len(nums)
    size = 1
    while size < n:
        size *= 2
    low, high, added = [0] * (2 * size), [0] * (2 * size), [0] * (2 * size)

    def apply(node, change):
        low[node] += change
        high[node] += change
        added[node] += change

    def update(node, start, end, left, right, change):
        if right < start or end < left:
            return
        if left <= start and end <= right:
            apply(node, change)
            return
        mid = (start + end) // 2
        update(2 * node, start, mid, left, right, change)
        update(2 * node + 1, mid + 1, end, left, right, change)
        a, b, extra = 2 * node, 2 * node + 1, added[node]
        low[node] = (low[a] if low[a] < low[b] else low[b]) + extra
        high[node] = (high[a] if high[a] > high[b] else high[b]) + extra

    def first_zero():
        if not low[1] <= 0 <= high[1]:
            return size
        node, pending = 1, 0
        while node < size:
            pending += added[node]
            node *= 2
            if not low[node] + pending <= 0 <= high[node] + pending:
                node += 1
        return node - size

    last = {}
    best = 0
    for r, x in enumerate(nums):
        update(1, 0, size - 1, last.get(x, -1) + 1, r, 1 if x % 2 else -1)
        last[x] = r
        start = first_zero()
        if start <= r:
            best = max(best, r - start + 1)
    return best
