from collections import Counter, defaultdict

def max_alternating_sum(nums: list[int], swaps: list[list[int]]) -> int:
    parent = list(range(len(nums)))

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for p, q in swaps:
        parent[find(p)] = find(q)
    groups = defaultdict(list)
    plus = Counter()
    for i, x in enumerate(nums):
        root = find(i)
        groups[root].append(x)
        plus[root] += i % 2 == 0
    total = 0
    for root, values in groups.items():
        values.sort(reverse=True)
        total += sum(values[:plus[root]]) - sum(values[plus[root]:])
    return total
