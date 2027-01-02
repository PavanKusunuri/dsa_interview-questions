from collections import Counter

def winning_player_count(n: int, pick: list[list[int]]) -> int:
    return len({x for (x, _), times in Counter(map(tuple, pick)).items() if times > x})
