from itertools import accumulate

def min_initial_strength(monsters: list[int], boosts: list[list[int]]) -> int:
    n = len(monsters)
    change = [0] * (n + 1)
    for l, r, v in boosts:
        change[l] += v
        change[r + 1] -= v
    bonus = list(accumulate(change))

    def wins(strength):
        for monster, extra in zip(monsters, bonus):
            if strength + extra < monster:
                return False
            strength = max(0, strength - monster)
        return True

    low, high = 0, sum(monsters)
    while low < high:
        mid = (low + high) // 2
        if wins(mid):
            high = mid
        else:
            low = mid + 1
    return low
