from math import lcm

def count_components(nums: list[int], threshold: int) -> int:
    present = set(x for x in nums if x <= threshold)
    parent = {x: x for x in present}

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for d in range(1, threshold + 1):
        first = 0
        for m in range(d, threshold + 1, d):
            if m not in present:
                continue
            if not first:
                first = m
            elif lcm(first, m) <= threshold:
                parent[find(m)] = find(first)
    return len(nums) - len(present) + sum(find(x) == x for x in present)
