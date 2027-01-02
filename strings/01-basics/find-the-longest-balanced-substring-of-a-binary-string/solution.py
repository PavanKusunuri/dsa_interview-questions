import re

def find_the_longest_balanced_substring(s: str) -> int:
    return max((2 * min(len(z), len(o)) for z, o in re.findall(r"(0+)(1+)", s)), default=0)
