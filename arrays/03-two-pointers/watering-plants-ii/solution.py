def minimum_refill(plants: list[int], capacity_a: int, capacity_b: int) -> int:
    i, j = 0, len(plants) - 1
    a, b = capacity_a, capacity_b
    refills = 0
    while i < j:
        if a < plants[i]:
            refills, a = refills + 1, capacity_a
        a -= plants[i]
        if b < plants[j]:
            refills, b = refills + 1, capacity_b
        b -= plants[j]
        i, j = i + 1, j - 1
    if i == j and max(a, b) < plants[i]:
        refills += 1
    return refills
