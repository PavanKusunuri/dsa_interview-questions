from functools import lru_cache
from itertools import accumulate

def stone_game_i_i(piles: list[int]) -> int:
    suffix = [0, *accumulate(reversed(piles))][::-1]

    @lru_cache(None)
    def best(i, m):
        if i + 2 * m >= len(piles):
            return suffix[i]
        return suffix[i] - min(best(i + x, max(m, x)) for x in range(1, 2 * m + 1))

    return best(0, 1)
