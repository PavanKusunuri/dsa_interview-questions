from functools import reduce

def nim_game(piles):
    return reduce(lambda a, b: a ^ b, piles) != 0
