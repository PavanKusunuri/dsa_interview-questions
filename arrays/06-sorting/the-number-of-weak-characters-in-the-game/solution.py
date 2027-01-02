def number_of_weak_characters(properties: list[list[int]]) -> int:
    best = weak = 0
    for _, defense in sorted(properties, key=lambda p: (-p[0], p[1])):
        if defense < best:
            weak += 1
        best = max(best, defense)
    return weak
