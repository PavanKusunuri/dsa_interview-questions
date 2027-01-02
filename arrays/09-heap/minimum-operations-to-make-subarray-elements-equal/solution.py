from bisect import bisect_left
from math import inf

def min_operations(nums, k):
    values = sorted(set(nums))
    size = len(values)
    count, total = [0] * (size + 1), [0] * (size + 1)

    def add(i, step, value):
        while i <= size:
            count[i] += step
            total[i] += value
            i += i & -i

    best = inf
    window = 0
    half = (k + 1) // 2
    for i, x in enumerate(nums):
        add(bisect_left(values, x) + 1, 1, x)
        window += x
        if i >= k:
            old = nums[i - k]
            add(bisect_left(values, old) + 1, -1, -old)
            window -= old
        if i >= k - 1:
            position, need, below = 0, half, 0
            step = 1 << size.bit_length()
            while step:
                if position + step <= size and count[position + step] < need:
                    position += step
                    need -= count[position]
                    below += total[position]
                step >>= 1
            median = values[position]
            low_sum = below + need * median
            cost = median * half - low_sum + (window - low_sum) - median * (k - half)
            best = min(best, cost)
    return best
