def sum_counts(nums: list[int]) -> int:
    n = len(nums)
    first, second = [0] * (n + 2), [0] * (n + 2)

    def add(tree, i, value):
        while i <= n:
            tree[i] += value
            i += i & -i

    def prefix(i):
        a = b = 0
        j = i
        while j:
            a += first[j]
            b += second[j]
            j &= j - 1
        return a * i - b

    last = {}
    total = answer = 0
    for right, x in enumerate(nums, 1):
        left = last.get(x, 0) + 1
        total += 2 * (prefix(right) - prefix(left - 1)) + right - left + 1
        add(first, left, 1)
        add(first, right + 1, -1)
        add(second, left, left - 1)
        add(second, right + 1, -right)
        last[x] = right
        answer += total
    return answer % (10**9 + 7)
