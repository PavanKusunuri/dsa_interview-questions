def earliest_full_bloom(plant_time: list[int], grow_time: list[int]) -> int:
    day = bloom = 0
    for grow, plant in sorted(zip(grow_time, plant_time), reverse=True):
        day += plant
        bloom = max(bloom, day + grow)
    return bloom
