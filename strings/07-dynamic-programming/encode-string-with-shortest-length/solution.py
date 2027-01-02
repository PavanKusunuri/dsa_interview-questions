from functools import lru_cache

def encode(s: str) -> str:
    @lru_cache(None)
    def best(t: str) -> str:
        result = t
        period = (t + t).find(t, 1)
        if period < len(t):
            candidate = f"{len(t) // period}[{best(t[:period])}]"
            if len(candidate) < len(result):
                result = candidate
        for i in range(1, len(t)):
            candidate = best(t[:i]) + best(t[i:])
            if len(candidate) < len(result):
                result = candidate
        return result

    return best(s)
