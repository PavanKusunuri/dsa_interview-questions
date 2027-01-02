def max_dist_to_closest(seats: list[int]) -> int:
    taken = [i for i, s in enumerate(seats) if s]
    between = max(((b - a) // 2 for a, b in zip(taken, taken[1:])), default=0)
    return max(between, taken[0], len(seats) - 1 - taken[-1])
