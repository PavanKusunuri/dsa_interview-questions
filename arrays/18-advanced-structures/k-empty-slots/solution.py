from math import inf

def k_empty_slots(bulbs, k):
    day = [0] * len(bulbs)
    for i, position in enumerate(bulbs, 1):
        day[position - 1] = i
    best = inf
    left, right = 0, k + 1
    i = 1
    while right < len(day):
        if i == right:
            best = min(best, max(day[left], day[right]))
        if i == right or day[i] < max(day[left], day[right]):
            left, right = i, i + k + 1
        i += 1
    return best if best < inf else -1
