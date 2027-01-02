def watering_plants(plants: list[int], capacity: int) -> int:
    water, steps = capacity, 0
    for i, need in enumerate(plants):
        if water < need:
            steps += 2 * i
            water = capacity
        water -= need
        steps += 1
    return steps
