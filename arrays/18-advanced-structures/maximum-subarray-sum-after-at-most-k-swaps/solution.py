from itertools import accumulate
from math import inf

def max_sum(nums: list[int], k: int) -> int:
    n = len(nums)
    order = sorted(range(n), key=nums.__getitem__)
    rank = [0] * n
    for position, i in enumerate(order, 1):
        rank[i] = position
    ordered = [nums[i] for i in order]
    prefix = [0, *accumulate(ordered)]
    width = [i & -i for i in range(n + 1)]
    block = [prefix[i] - prefix[i - width[i]] for i in range(n + 1)]

    def select(counts, sums, j):
        """The j-th smallest value of a set and the sum of the j - 1 before it."""
        position = smaller = 0
        step = 1 << n.bit_length()
        while step:
            node = position + step
            if node <= n and counts(node) < j:
                position = node
                j -= counts(node)
                smaller += sums(node)
            step >>= 1
        return ordered[position], smaller

    best = -inf
    for left in range(n):
        count, total = [0] * (n + 1), [0] * (n + 1)
        inside = 0
        for right in range(left, n):
            i = rank[right]
            while i <= n:
                count[i] += 1
                total[i] += nums[right]
                i += i & -i
            inside += nums[right]
            size = right - left + 1
            value = inside
            if k:
                value = prefix[n] - prefix[n - size]
                if k <= size and k <= n - size:
                    low, below = select(count.__getitem__, total.__getitem__, k)
                    high, smaller = select(lambda v: width[v] - count[v], lambda v: block[v] - total[v], n - size - k + 1)
                    if high > low:
                        value = inside - below - low + (prefix[n] - inside - smaller)
            best = max(best, value)
    return best
