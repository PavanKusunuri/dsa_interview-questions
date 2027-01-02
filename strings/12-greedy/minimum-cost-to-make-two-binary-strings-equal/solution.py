def minimum_cost(s: str, t: str, flip_cost: int, swap_cost: int, cross_cost: int) -> int:
    zero_one = sum(a < b for a, b in zip(s, t))
    one_zero = sum(a > b for a, b in zip(s, t))
    pairs = min(zero_one, one_zero)
    rest = abs(zero_one - one_zero)
    return (pairs * min(swap_cost, 2 * flip_cost)
            + rest // 2 * min(cross_cost + swap_cost, 2 * flip_cost)
            + rest % 2 * flip_cost)
