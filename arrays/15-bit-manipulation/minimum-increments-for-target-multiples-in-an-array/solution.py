from math import lcm, inf

def minimum_increments(nums: list[int], target: list[int]) -> int:
    full = (1 << len(target)) - 1
    multiple = [1] * (full + 1)
    for mask in range(1, full + 1):
        multiple[mask] = lcm(*(t for i, t in enumerate(target) if mask >> i & 1))
    best = [0] + [inf] * full
    for x in nums:
        cost = [-x % m for m in multiple]
        grown = best[:]
        for mask in range(full + 1):
            if best[mask] == inf:
                continue
            rest = full & ~mask
            part = rest
            while part:
                grown[mask | part] = min(grown[mask | part], best[mask] + cost[part])
                part = (part - 1) & rest
        best = grown
    return best[full]
