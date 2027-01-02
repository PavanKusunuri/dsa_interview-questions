import re

def max_potholes(road: str, budget: int) -> int:
    fixed = 0
    for size in sorted(map(len, re.findall("x+", road)), reverse=True):
        take = min(size, budget - 1)
        if take <= 0:
            break
        fixed += take
        budget -= take + 1
    return fixed
