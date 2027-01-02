from math import inf

def minimum_cost(nums: list[int], k: int, dist: int) -> int:
    n = len(nums)
    order = sorted(range(1, n), key=lambda i: (nums[i], i))
    rank = {i: r for r, i in enumerate(order, 1)}
    m = len(order)
    count, total = [0] * (m + 1), [0] * (m + 1)

    def update(i, sign):
        r = rank[i]
        while r <= m:
            count[r] += sign
            total[r] += sign * nums[i]
            r += r & -r

    def smallest(need):
        at = result = 0
        for bit in range(m.bit_length() - 1, -1, -1):
            after = at + (1 << bit)
            if after <= m and count[after] <= need:
                at = after
                need -= count[after]
                result += total[after]
        return result

    best = inf
    for i in range(1, n):
        update(i, 1)
        if i > dist + 1:
            update(i - dist - 1, -1)
        if i >= dist + 1:
            best = min(best, smallest(k - 1))
    return nums[0] + best
