from itertools import accumulate

def stone_game_v_i_i(stones: list[int]) -> int:
    n = len(stones)
    prefix = [0, *accumulate(stones)]
    best = [0] * n
    for i in range(n - 2, -1, -1):
        for j in range(i + 1, n):
            best[j] = max(prefix[j + 1] - prefix[i + 1] - best[j],
                          prefix[j] - prefix[i] - best[j - 1])
    return best[-1]
