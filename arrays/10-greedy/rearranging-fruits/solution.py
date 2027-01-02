from collections import Counter

def min_cost(basket1: list[int], basket2: list[int]) -> int:
    balance = Counter(basket1)
    balance.subtract(basket2)
    smallest = min(min(basket1), min(basket2))
    surplus = []
    for value, count in balance.items():
        if count % 2:
            return -1
        surplus += [value] * (abs(count) // 2)
    surplus.sort()
    return sum(min(v, 2 * smallest) for v in surplus[:len(surplus) // 2])
