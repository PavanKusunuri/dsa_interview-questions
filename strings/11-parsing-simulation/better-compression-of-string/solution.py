import re
from collections import Counter

def better_compression(compressed: str) -> str:
    total: Counter = Counter()
    for letter, count in re.findall(r"([a-z])(\d+)", compressed):
        total[letter] += int(count)
    return "".join(f"{c}{total[c]}" for c in sorted(total))
