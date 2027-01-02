def two_city_sched_cost(costs: list[list[int]]) -> int:
    order = sorted(costs, key=lambda c: c[0] - c[1])
    half = len(costs) // 2
    return sum(a for a, _ in order[:half]) + sum(b for _, b in order[half:])
