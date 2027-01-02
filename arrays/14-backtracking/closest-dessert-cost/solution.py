def closest_cost(base_costs: list[int], topping_costs: list[int], target: int) -> int:
    extras = {0}
    for t in topping_costs:
        extras = {e + k * t for e in extras for k in range(3)}
    return min((b + e for b in base_costs for e in extras), key=lambda v: (abs(v - target), v))
