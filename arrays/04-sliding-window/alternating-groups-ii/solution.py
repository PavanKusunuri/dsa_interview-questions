def number_of_alternating_groups(colors: list[int], k: int) -> int:
    n = len(colors)
    run = total = 0
    for i in range(n + k - 1):
        run = run + 1 if i and colors[i % n] != colors[(i - 1) % n] else 1
        total += run >= k
    return total
