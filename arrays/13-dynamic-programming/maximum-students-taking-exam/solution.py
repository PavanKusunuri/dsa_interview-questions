def max_students(seats: list[list[str]]) -> int:
    n = len(seats[0])
    best = {0: 0}
    for row in seats:
        good = sum(1 << i for i, seat in enumerate(row) if seat == ".")
        following = {}
        for mask in range(1 << n):
            if mask & ~good or mask & (mask << 1):
                continue
            size = bin(mask).count("1")
            following[mask] = size + max(total for above, total in best.items()
                                         if not mask & (above << 1) and not mask & (above >> 1))
        best = following
    return max(best.values())
