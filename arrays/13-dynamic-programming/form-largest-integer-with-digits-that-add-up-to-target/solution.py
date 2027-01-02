from math import inf

def largest_number(cost: list[int], target: int) -> str:
    length = [0] + [-inf] * target
    for t in range(1, target + 1):
        length[t] = max((length[t - c] + 1 for c in cost if c <= t), default=-inf)
    if length[target] < 0:
        return "0"
    digits = []
    for d in range(9, 0, -1):
        c = cost[d - 1]
        while target >= c and length[target - c] == length[target] - 1:
            digits.append(str(d))
            target -= c
    return "".join(digits)
