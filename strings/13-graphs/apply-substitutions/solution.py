import re
from functools import lru_cache

def apply_substitutions(replacements: list[list[str]], text: str) -> str:
    values = dict(replacements)

    @lru_cache(None)
    def value(key: str) -> str:
        return expand(values[key])

    def expand(template: str) -> str:
        return re.sub(r"%(\w+)%", lambda m: value(m.group(1)), template)

    return expand(text)
