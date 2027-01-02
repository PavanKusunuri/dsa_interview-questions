from math import inf

def max_coins(lane1, lane2):
    zero = one = two = -inf
    best = -inf
    for a, b in zip(lane1, lane2):
        zero, one, two = a + max(zero, 0), b + max(one, zero, 0), a + max(two, one, 0)
        best = max(best, zero, one, two)
    return best
