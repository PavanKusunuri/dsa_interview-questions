import re
from functools import lru_cache

def find_min_step(board: str, hand: str) -> int:
    def collapse(b: str) -> str:
        while True:
            shorter = re.sub(r"(.)\1{2,}", "", b, count=1)
            if shorter == b:
                return b
            b = shorter

    @lru_cache(maxsize=None)
    def dfs(b: str, h: str) -> float:
        if not b:
            return 0
        best = float("inf")
        for i, ball in enumerate(h):
            if i and h[i - 1] == ball:
                continue
            for j in range(len(b) + 1):
                if j and b[j - 1] == ball:
                    continue
                same = j < len(b) and b[j] == ball
                split = 0 < j < len(b) and b[j - 1] == b[j]
                if same or split:
                    best = min(best, 1 + dfs(collapse(b[:j] + ball + b[j:]), h[:i] + h[i + 1:]))
        return best

    result = dfs(board, "".join(sorted(hand)))
    return -1 if result == float("inf") else int(result)
