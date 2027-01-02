from bisect import bisect_right
from itertools import accumulate

def maximum_coins(heroes, monsters, coins):
    pairs = sorted(zip(monsters, coins))
    powers = [p for p, _ in pairs]
    total = [0, *accumulate(c for _, c in pairs)]
    return [total[bisect_right(powers, h)] for h in heroes]
