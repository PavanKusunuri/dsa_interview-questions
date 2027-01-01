import re

def expand(s: str) -> list[str]:
    result = [""]
    for braced, single in re.findall(r"\{([^}]*)\}|(\w)", s):
        options = braced.split(",") if braced else [single]
        result = [prefix + c for prefix in result for c in options]
    return sorted(result)
