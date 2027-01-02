def count_of_peaks(nums: list[int], queries: list[list[int]]) -> list[int]:
    a = nums[:]
    n = len(a)
    tree, flag = [0] * (n + 1), [0] * n

    def refresh(i):
        if not 0 < i < n - 1:
            return
        peak = int(a[i - 1] < a[i] > a[i + 1])
        change = peak - flag[i]
        flag[i] = peak
        j = i + 1
        while change and j <= n:
            tree[j] += change
            j += j & -j

    def prefix(i):
        total = 0
        while i > 0:
            total += tree[i]
            i &= i - 1
        return total

    for i in range(n):
        refresh(i)
    result = []
    for kind, x, y in queries:
        if kind == 1:
            result.append(prefix(y) - prefix(x + 1) if y - x > 1 else 0)
        else:
            a[x] = y
            for i in (x - 1, x, x + 1):
                refresh(i)
    return result
