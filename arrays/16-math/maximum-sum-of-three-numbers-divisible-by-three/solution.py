def maximum_sum(nums: list[int]) -> int:
    groups = [[], [], []]
    for x in sorted(nums, reverse=True):
        if len(groups[x % 3]) < 3:
            groups[x % 3].append(x)
    options = [sum(g) for g in groups if len(g) == 3]
    if all(groups):
        options.append(sum(g[0] for g in groups))
    return max(options, default=0)
