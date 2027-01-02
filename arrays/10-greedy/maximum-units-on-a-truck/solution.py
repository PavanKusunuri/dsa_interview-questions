def maximum_units(box_types: list[list[int]], truck_size: int) -> int:
    total = 0
    for count, units in sorted(box_types, key=lambda b: -b[1]):
        take = min(count, truck_size)
        total += take * units
        truck_size -= take
    return total
