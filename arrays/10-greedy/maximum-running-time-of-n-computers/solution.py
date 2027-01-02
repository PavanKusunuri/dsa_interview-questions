def max_run_time(n: int, batteries: list[int]) -> int:
    batteries = sorted(batteries)
    total = sum(batteries)
    while batteries[-1] > total // n:
        total -= batteries.pop()
        n -= 1
    return total // n
