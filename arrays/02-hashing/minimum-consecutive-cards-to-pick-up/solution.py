from math import inf

def minimum_card_pickup(cards: list[int]) -> int:
    last, best = {}, inf
    for i, c in enumerate(cards):
        if c in last:
            best = min(best, i - last[c] + 1)
        last[c] = i
    return best if best < inf else -1
