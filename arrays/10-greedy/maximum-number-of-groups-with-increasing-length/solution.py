def max_increasing_groups(usage_limits: list[int]) -> int:
    total = groups = 0
    for x in sorted(usage_limits):
        total += x
        if total >= (groups + 1) * (groups + 2) // 2:
            groups += 1
    return groups
