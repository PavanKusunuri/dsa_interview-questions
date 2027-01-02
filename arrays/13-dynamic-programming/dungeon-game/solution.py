from math import inf

def calculate_minimum_h_p(dungeon: list[list[int]]) -> int:
    n = len(dungeon[0])
    need = [inf] * (n + 1)
    need[n - 1] = 1
    for row in reversed(dungeon):
        for c in range(n - 1, -1, -1):
            need[c] = max(1, min(need[c], need[c + 1]) - row[c])
    return need[0]
