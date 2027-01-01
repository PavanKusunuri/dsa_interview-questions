from collections import Counter
from functools import lru_cache

def min_stickers(stickers: list[str], target: str) -> int:
    counts = [Counter(s) for s in stickers]

    @lru_cache(maxsize=None)
    def solve(need: str) -> float:
        if not need:
            return 0
        best = float("inf")
        for sticker in counts:
            if need[0] in sticker:
                rest = "".join(sorted((Counter(need) - sticker).elements()))
                best = min(best, 1 + solve(rest))
        return best

    answer = solve("".join(sorted(target)))
    return -1 if answer == float("inf") else int(answer)
