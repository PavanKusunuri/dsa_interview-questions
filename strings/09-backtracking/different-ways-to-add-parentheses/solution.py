from functools import lru_cache

def diff_ways_to_compute(expression: str) -> list[int]:
    @lru_cache(maxsize=None)
    def solve(text: str) -> tuple[int, ...]:
        if text.isdigit():
            return (int(text),)
        result = []
        for i, c in enumerate(text):
            if c in "+-*":
                for a in solve(text[:i]):
                    for b in solve(text[i + 1:]):
                        result.append(a + b if c == "+" else a - b if c == "-" else a * b)
        return tuple(result)

    return list(solve(expression))
