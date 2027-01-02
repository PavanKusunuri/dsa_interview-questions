def maximum_bags(capacity: list[int], rocks: list[int], additional_rocks: int) -> int:
    full = 0
    for need in sorted(c - r for c, r in zip(capacity, rocks)):
        if need > additional_rocks:
            break
        additional_rocks -= need
        full += 1
    return full
