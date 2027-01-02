def count_of_peaks(nums: list[int], queries: list[list[int]]) -> list[int]:
    n = len(nums)
    a = nums[:]
    count, gaps = [0] * (n + 1), [0] * (n + 1)
    value = [0] * n
    is_peak = [False] * n

    def add(tree, i, change):
        i += 1
        while i <= n:
            tree[i] += change
            i += i & -i

    def prefix(tree, i):
        """Sum over positions 0..i."""
        i += 1
        total = 0
        while i:
            total += tree[i]
            i &= i - 1
        return total

    def kth(k):
        position, step = 0, 1 << n.bit_length()
        while step:
            if position + step <= n and count[position + step] < k:
                position += step
                k -= count[position]
            step >>= 1
        return position if position < n else None

    def before(p):
        k = prefix(count, p - 1)
        return kth(k) if k else None

    def after(p):
        return kth(prefix(count, p) + 1)

    def store(p):
        previous = before(p)
        gap = 0 if previous is None else p - previous
        new = gap * (gap - 1) // 2
        add(gaps, p, new - value[p])
        value[p] = new

    def refresh(p):
        peak = 0 < p < n - 1 and a[p - 1] < a[p] > a[p + 1]
        if peak == is_peak[p]:
            return
        is_peak[p] = peak
        add(count, p, 1 if peak else -1)
        if peak:
            store(p)
        else:
            add(gaps, p, -value[p])
            value[p] = 0
        following = after(p)
        if following is not None:
            store(following)

    for p in range(n):
        refresh(p)
    result = []
    for kind, x, y in queries:
        if kind == 2:
            a[x] = y
            for p in (x - 1, x, x + 1):
                if 0 <= p < n:
                    refresh(p)
            continue
        first = after(x)
        if first is None or first >= y:
            result.append(0)
            continue
        last = before(y)
        length = y - x
        result.append(length * (length - 1) // 2 - (prefix(gaps, last) - prefix(gaps, first))
                      - (first - x) * (first - x - 1) // 2 - (y - last) * (y - last - 1) // 2)
    return result
