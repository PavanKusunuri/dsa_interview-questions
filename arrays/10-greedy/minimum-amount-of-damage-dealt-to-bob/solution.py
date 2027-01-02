from functools import cmp_to_key

def min_damage(power: int, damage: list[int], health: list[int]) -> int:
    enemies = [(d, (h + power - 1) // power) for d, h in zip(damage, health)]
    enemies.sort(key=cmp_to_key(lambda a, b: b[0] * a[1] - a[0] * b[1]))
    time = total = 0
    for d, seconds in enemies:
        time += seconds
        total += d * time
    return total
