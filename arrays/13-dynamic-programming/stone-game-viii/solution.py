from itertools import accumulate

def stone_game_v_i_i_i(stones: list[int]) -> int:
    prefix = list(accumulate(stones))
    best = prefix[-1]
    for i in range(len(stones) - 2, 0, -1):
        best = max(best, prefix[i] - best)
    return best
