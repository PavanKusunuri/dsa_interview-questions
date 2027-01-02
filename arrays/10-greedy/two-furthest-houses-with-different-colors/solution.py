def max_distance(colors: list[int]) -> int:
    n = len(colors)
    return max(max(i if c != colors[0] else 0, n - 1 - i if c != colors[-1] else 0)
               for i, c in enumerate(colors))
