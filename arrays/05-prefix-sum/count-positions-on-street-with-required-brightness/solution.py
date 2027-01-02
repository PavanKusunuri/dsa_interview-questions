from itertools import accumulate

def meet_requirement(n, lights, requirement):
    change = [0] * (n + 1)
    for position, reach in lights:
        change[max(position - reach, 0)] += 1
        change[min(position + reach, n - 1) + 1] -= 1
    return sum(have >= need for have, need in zip(accumulate(change), requirement))
