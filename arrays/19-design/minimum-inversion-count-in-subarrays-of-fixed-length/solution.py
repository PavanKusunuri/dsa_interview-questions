from math import inf

def min_inversion_count(nums: list[int], k: int) -> int:
    rank = {v: i for i, v in enumerate(sorted(set(nums)), 1)}
    order = [rank[v] for v in nums]
    tree = [0] * (len(rank) + 1)

    def add(i, change):
        while i < len(tree):
            tree[i] += change
            i += i & -i

    def count(i):
        total = 0
        while i:
            total += tree[i]
            i &= i - 1
        return total

    inversions = 0
    best = inf
    for i, r in enumerate(order):
        inversions += min(i, k - 1) - count(r)
        add(r, 1)
        if i >= k - 1:
            best = min(best, inversions)
            old = order[i - k + 1]
            inversions -= count(old - 1)
            add(old, -1)
    return best
