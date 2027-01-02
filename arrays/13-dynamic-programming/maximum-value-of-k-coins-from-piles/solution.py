from itertools import accumulate

def max_value_of_coins(piles: list[list[int]], k: int) -> int:
    best = [0] * (k + 1)
    for pile in piles:
        prefix = list(accumulate(pile, initial=0))
        for total in range(k, 0, -1):
            best[total] = max(best[total - take] + prefix[take] for take in range(min(total, len(pile)) + 1))
    return best[k]
