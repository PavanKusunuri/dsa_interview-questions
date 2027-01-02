def max_energy_boost(energyDrinkA: list[int], energyDrinkB: list[int]) -> int:
    a = b = 0
    for x, y in zip(energyDrinkA, energyDrinkB):
        a, b = max(a + x, b), max(b + y, a)
    return max(a, b)
