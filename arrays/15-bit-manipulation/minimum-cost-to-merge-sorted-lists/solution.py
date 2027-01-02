from bisect import bisect_right
from math import inf

def min_merge_cost(lists: list[list[int]]) -> int:
    n = len(lists)
    values = sorted({x for a in lists for x in a})
    size, median, best = [0] * (1 << n), [0] * (1 << n), [0] * (1 << n)
    for mask in range(1, 1 << n):
        members = [lists[i] for i in range(n) if mask >> i & 1]
        size[mask] = sum(map(len, members))
        need = (size[mask] + 1) // 2
        low, high = 0, len(values) - 1
        while low < high:
            mid = (low + high) // 2
            if sum(bisect_right(a, values[mid]) for a in members) >= need:
                high = mid
            else:
                low = mid + 1
        median[mask] = values[low]
        if mask & (mask - 1):
            cheapest = inf
            first = mask & -mask
            rest = mask ^ first
            part = rest
            while part:
                part = (part - 1) & rest
                a = first | part
                b = mask ^ a
                cost = best[a] + best[b] + abs(median[a] - median[b])
                if cost < cheapest:
                    cheapest = cost
            best[mask] = cheapest + size[mask]
    return best[-1]
