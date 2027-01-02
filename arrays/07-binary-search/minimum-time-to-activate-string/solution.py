from itertools import pairwise

def min_time(s: str, order: list[int], k: int) -> int:
    n = len(s)
    total = n * (n + 1) // 2
    if total < k:
        return -1

    def active(t):
        starred = sorted(order[:t + 1])
        clean = sum((b - a - 1) * (b - a) // 2 for a, b in pairwise([-1, *starred, n]))
        return total - clean >= k

    low, high = 0, n - 1
    while low < high:
        mid = (low + high) // 2
        if active(mid):
            high = mid
        else:
            low = mid + 1
    return low
