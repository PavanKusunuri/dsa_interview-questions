def number_of_alternating_groups(colors: list[int]) -> int:
    n = len(colors)
    return sum(colors[i - 1] != colors[i] != colors[(i + 1) % n] for i in range(n))
