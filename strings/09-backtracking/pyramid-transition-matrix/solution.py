from collections import defaultdict
from functools import lru_cache
from itertools import product

def pyramid_transition(bottom: str, allowed: list[str]) -> bool:
    tops = defaultdict(list)
    for left, right, top in allowed:
        tops[left + right].append(top)

    @lru_cache(maxsize=None)
    def build(row: str) -> bool:
        if len(row) == 1:
            return True
        options = [tops.get(row[i:i + 2]) for i in range(len(row) - 1)]
        return all(options) and any(build("".join(nxt)) for nxt in product(*options))

    return build(bottom)
