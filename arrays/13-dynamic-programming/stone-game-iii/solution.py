from math import inf

def stone_game_i_i_i(stone_value: list[int]) -> str:
    following = [0, 0, 0]  # best difference from i+1, i+2, i+3
    for i in range(len(stone_value) - 1, -1, -1):
        taken, best = 0, -inf
        for x in range(min(3, len(stone_value) - i)):
            taken += stone_value[i + x]
            best = max(best, taken - following[x])
        following = [best] + following[:2]
    return "Alice" if following[0] > 0 else "Bob" if following[0] < 0 else "Tie"
