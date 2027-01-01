def min_cost_colorful(colors: str, needed_time: list[int]) -> int:
    total = keep = 0
    for i, (color, time) in enumerate(zip(colors, needed_time)):
        if i and color == colors[i - 1]:
            total += min(keep, time)
            keep = max(keep, time)
        else:
            keep = time
    return total
