import re
from collections import Counter

def most_common_word(paragraph: str, banned: list[str]) -> str:
    blocked = set(banned)
    words = re.findall(r"[a-z]+", paragraph.lower())
    return Counter(w for w in words if w not in blocked).most_common(1)[0][0]
