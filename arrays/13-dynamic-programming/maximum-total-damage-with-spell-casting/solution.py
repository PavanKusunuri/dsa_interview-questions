from collections import Counter

def maximum_total_damage(power: list[int]) -> int:
    count = Counter(power)
    values = sorted(count)
    best = [0]
    j = 0
    for v in values:
        while values[j] < v - 2:
            j += 1
        best.append(max(best[-1], best[j] + v * count[v]))
    return best[-1]
