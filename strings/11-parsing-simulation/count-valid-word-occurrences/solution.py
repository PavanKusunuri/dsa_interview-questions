import re
from collections import Counter

def count_word_occurrences(chunks: list[str], queries: list[str]) -> list[int]:
    count = Counter(re.findall(r"[a-z]+(?:-[a-z]+)*", "".join(chunks)))
    return [count[q] for q in queries]
