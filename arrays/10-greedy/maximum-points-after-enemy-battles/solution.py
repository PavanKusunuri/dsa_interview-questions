def maximum_points(enemyEnergies: list[int], currentEnergy: int) -> int:
    weakest = min(enemyEnergies)
    if currentEnergy < weakest:
        return 0
    return (currentEnergy + sum(enemyEnergies) - weakest) // weakest
