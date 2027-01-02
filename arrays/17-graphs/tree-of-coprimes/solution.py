from collections import defaultdict
from math import gcd

def get_coprimes(nums: list[int], edges: list[list[int]]) -> list[int]:
    near = defaultdict(list)
    for a, b in edges:
        near[a].append(b)
        near[b].append(a)
    coprime = [[v for v in range(1, 51) if gcd(u, v) == 1] for u in range(51)]
    stacks = defaultdict(list)  # value -> [(depth, node)] on the current path
    result = [-1] * len(nums)
    walk = [(0, -1, 0, False)]
    while walk:
        node, parent, depth, leaving = walk.pop()
        if leaving:
            stacks[nums[node]].pop()
            continue
        found = max((stacks[v][-1] for v in coprime[nums[node]] if stacks[v]), default=(0, -1))
        result[node] = found[1]
        stacks[nums[node]].append((depth, node))
        walk.append((node, parent, depth, True))
        walk += [(child, node, depth + 1, False) for child in near[node] if child != parent]
    return result
