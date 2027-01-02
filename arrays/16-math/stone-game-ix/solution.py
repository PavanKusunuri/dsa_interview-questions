from collections import Counter

def stone_game_i_x(stones: list[int]) -> bool:
    count = Counter(s % 3 for s in stones)
    if count[0] % 2 == 0:
        return count[1] > 0 and count[2] > 0
    return abs(count[1] - count[2]) > 2
